import { EngineConfig, GeminiVoiceName, VoiceBreathLevel, VoicePreset, VoiceProvider } from '../types';
import { toCustomApiPayload } from './apiClient';

export const VOICE_PROVIDER_OPTIONS: Array<{
  id: VoiceProvider;
  label: string;
  desc: string;
}> = [
  { id: 'keyless', label: '免API即时男声', desc: '零配置直出 · 实时流畅' },
  { id: 'gemini', label: 'Gemini 原生男声', desc: '高拟真气声 · 需配置密钥' },
];

export const VOICE_PRESET_OPTIONS: Array<{
  id: VoicePreset;
  label: string;
  desc: string;
}> = [
  { id: 'yandere_whisper', label: '偏执贴耳低语', desc: '纤细轻哑 · 占有着迷' },
  { id: 'soft_youth', label: '温柔青年轻声', desc: '清润哄人 · 柔和近距' },
  { id: 'lazy_teasing', label: '慵懒逗弄轻笑', desc: '坏笑从容 · 漫不经心' },
  { id: 'cold_commanding', label: '冷淡克制低音', desc: '冷静沉稳 · 压迫占有' },
];

export const GEMINI_VOICE_OPTIONS: Array<{ id: GeminiVoiceName; label: string }> = [
  { id: 'Orus', label: 'Orus · 偏执低语男声' },
  { id: 'Puck', label: 'Puck · 纤细青年男声' },
  { id: 'Fenrir', label: 'Fenrir · 慵懒随性男声' },
  { id: 'Charon', label: 'Charon · 冷冽克制男声' },
];

export const VOICE_BREATH_OPTIONS: Array<{ id: VoiceBreathLevel; label: string }> = [
  { id: 'off', label: '无气声' },
  { id: 'soft', label: '微气声' },
  { id: 'medium', label: '贴耳气声' },
  { id: 'whisper', label: '浓气声' },
];

const PRESET_DEFAULT_VOICE: Record<VoicePreset, GeminiVoiceName> = {
  yandere_whisper: 'Orus',
  soft_youth: 'Puck',
  lazy_teasing: 'Fenrir',
  cold_commanding: 'Charon',
  husky_low: 'Charon',
  fragile_clingy: 'Puck',
};

const ALLOWED_MALE_VOICES = new Set<GeminiVoiceName>(['Orus', 'Puck', 'Fenrir', 'Charon']);

const LEGACY_FEMALE_TO_MALE: Record<string, GeminiVoiceName> = {
  Zephyr: 'Puck',
  Aoede: 'Puck',
  Kore: 'Orus',
  Leda: 'Puck',
};

export function normalizeVoicePreset(raw?: string): VoicePreset {
  if (raw === 'yandere_whisper') return 'yandere_whisper';
  if (raw === 'soft_youth') return 'soft_youth';
  if (raw === 'lazy_teasing' || raw === 'fragile_clingy') return 'lazy_teasing';
  return 'cold_commanding';
}

export function defaultVoiceForPreset(preset: VoicePreset): GeminiVoiceName {
  return PRESET_DEFAULT_VOICE[normalizeVoicePreset(preset)] || 'Charon';
}

export function normalizeMaleVoiceName(voiceName?: string, preset?: string): GeminiVoiceName {
  const mapped = voiceName ? LEGACY_FEMALE_TO_MALE[voiceName] || voiceName : '';
  if (mapped && ALLOWED_MALE_VOICES.has(mapped as GeminiVoiceName)) {
    return mapped as GeminiVoiceName;
  }
  return defaultVoiceForPreset(normalizeVoicePreset(preset));
}

export interface PlayLoadJapaneseVoiceOptions {
  text: string;
  japaneseText?: string;
  characterName?: string;
  emotion?: string;
  voiceMode?: 'speech' | 'singing' | 'recording';
  voiceProfile?: 'call' | 'companion' | 'desk_pet' | 'wechat';
  engine?: EngineConfig;
  dedupeKey?: string;
  forceRefresh?: boolean;
  onLoadingChange?: (loading: boolean) => void;
  onStart?: (resolvedJa: string, durationSec: number) => void;
  onProgress?: (ratio: number) => void;
  onEnd?: () => void;
  onError?: (message: string) => void;
}

interface CachedTtsEntry {
  blobUrl: string;
  japaneseText: string;
  durationHintSec: number;
}

const ttsClientCache = new Map<string, CachedTtsEntry>();
let activeAudioEl: HTMLAudioElement | null = null;
let activeRafId: number | null = null;
let activePlayToken = 0;
let activeInFlightKey: string | null = null;
let sharedAudioCtx: AudioContext | null = null;

function stopProgressLoop() {
  if (activeRafId !== null) {
    window.cancelAnimationFrame(activeRafId);
    activeRafId = null;
  }
}

export function unlockVoicePlayback(): void {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx) {
      if (!sharedAudioCtx) {
        sharedAudioCtx = new AudioCtx();
      }
      if (sharedAudioCtx.state === 'suspended') {
        void sharedAudioCtx.resume();
      }
    }
  } catch {
    // ignore WebAudio unlock issues
  }
}

export function stopLoadVoice(): void {
  activePlayToken += 1;
  activeInFlightKey = null;
  stopProgressLoop();
  if (activeAudioEl) {
    try {
      activeAudioEl.onended = null;
      activeAudioEl.onerror = null;
      activeAudioEl.pause();
      activeAudioEl.src = '';
    } catch {
      // ignore pause errors
    }
    activeAudioEl = null;
  }
}

function base64ToBlobUrl(audioBase64: string, mimeType: string): string {
  const binary = window.atob(audioBase64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  const blob = new Blob([bytes], { type: mimeType || 'audio/wav' });
  return URL.createObjectURL(blob);
}

export async function playLoadJapaneseVoice(
  options: PlayLoadJapaneseVoiceOptions
): Promise<{ played: boolean; deduped?: boolean; japaneseText?: string; error?: string }> {
  const cleanText = String(options.text || options.japaneseText || '').trim();
  if (!cleanText) {
    return { played: false, error: '没有可配音的台词内容' };
  }

  const preset = normalizeVoicePreset(options.engine?.voicePreset);
  const voiceProvider: VoiceProvider = 'keyless';
  const voiceName = normalizeMaleVoiceName(options.engine?.voiceName, preset);
  const voiceBreathLevel: VoiceBreathLevel = options.engine?.voiceBreathLevel || 'whisper';
  const voiceProfile = options.voiceProfile || 'wechat';
  const voiceMode = options.voiceMode || 'speech';

  const cacheKey = `v4_load_ref::${voiceProvider}::${voiceProfile}::${preset}::${voiceName}::${voiceBreathLevel}::${voiceMode}::${
    options.emotion || 'neutral'
  }::${options.japaneseText || cleanText}`;

  if (options.dedupeKey && activeInFlightKey === options.dedupeKey && !options.forceRefresh) {
    return { played: false, deduped: true };
  }

  stopLoadVoice();
  const playToken = activePlayToken;
  activeInFlightKey = options.dedupeKey || cacheKey;

  try {
    let entry = !options.forceRefresh ? ttsClientCache.get(cacheKey) : undefined;
    if (!entry) {
      options.onLoadingChange?.(true);
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: cleanText,
          japaneseText: options.japaneseText,
          emotion: options.emotion,
          voiceMode,
          voiceProvider,
          voicePreset: preset,
          voiceName,
          voiceBreathLevel,
          voiceProfile,
          characterName: options.characterName,
          customConfig: options.engine ? toCustomApiPayload(options.engine) : undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.audioBase64) {
        const msg = String(data?.error || '语音合成失败');
        if (playToken === activePlayToken) {
          options.onLoadingChange?.(false);
          options.onError?.(msg);
        }
        return { played: false, error: msg };
      }

      if (ttsClientCache.size >= 48) {
        const oldest = ttsClientCache.keys().next().value;
        if (oldest) {
          const oldEntry = ttsClientCache.get(oldest);
          if (oldEntry) URL.revokeObjectURL(oldEntry.blobUrl);
          ttsClientCache.delete(oldest);
        }
      }

      const blobUrl = base64ToBlobUrl(String(data.audioBase64), String(data.mimeType || 'audio/wav'));
      const byteLen = Number(data.byteLength || 0);
      const durationHintSec = byteLen > 44 ? Math.max(0.8, byteLen / 48000) : 2.4;
      entry = {
        blobUrl,
        japaneseText: String(data.japaneseText || options.japaneseText || cleanText),
        durationHintSec,
      };
      ttsClientCache.set(cacheKey, entry);
    }

    if (playToken !== activePlayToken) {
      options.onLoadingChange?.(false);
      return { played: false, deduped: true };
    }

    options.onLoadingChange?.(false);

    const audio = new Audio(entry.blobUrl);
    activeAudioEl = audio;

    return await new Promise((resolve) => {
      let started = false;
      let settled = false;

      const finish = (played: boolean, errMsg?: string) => {
        if (settled) return;
        settled = true;
        stopProgressLoop();
        if (activeAudioEl === audio) {
          activeAudioEl = null;
        }
        if (activeInFlightKey === (options.dedupeKey || cacheKey)) {
          activeInFlightKey = null;
        }
        if (playToken === activePlayToken) {
          if (errMsg) {
            options.onError?.(errMsg);
          } else {
            options.onProgress?.(1);
            options.onEnd?.();
          }
        }
        resolve(errMsg ? { played: false, error: errMsg } : { played });
      };

      const startLoop = () => {
        if (started || playToken !== activePlayToken) return;
        started = true;
        const dur =
          Number.isFinite(audio.duration) && audio.duration > 0.1
            ? audio.duration
            : entry.durationHintSec;
        options.onStart?.(entry.japaneseText, dur);

        const tick = () => {
          if (settled || playToken !== activePlayToken) return;
          const totalDur =
            Number.isFinite(audio.duration) && audio.duration > 0.1 ? audio.duration : dur;
          if (totalDur > 0) {
            options.onProgress?.(Math.min(1, audio.currentTime / totalDur));
          }
          activeRafId = window.requestAnimationFrame(tick);
        };
        activeRafId = window.requestAnimationFrame(tick);
      };

      audio.onloadedmetadata = () => {
        if (started && playToken === activePlayToken && Number.isFinite(audio.duration)) {
          options.onProgress?.(Math.min(1, audio.currentTime / Math.max(0.1, audio.duration)));
        }
      };

      audio.onended = () => finish(true);
      audio.onerror = () => finish(false, '音频播放失败');

      void audio
        .play()
        .then(() => {
          if (playToken !== activePlayToken) {
            try {
              audio.pause();
            } catch {
              // ignore
            }
            finish(false);
            return;
          }
          startLoop();
        })
        .catch(() => {
          finish(false, '浏览器拦截了自动播放，请点击重播');
        });
    });
  } catch (err) {
    if (activeInFlightKey === (options.dedupeKey || cacheKey)) {
      activeInFlightKey = null;
    }
    const msg = err instanceof Error ? err.message : '语音请求异常';
    if (playToken === activePlayToken) {
      options.onLoadingChange?.(false);
      options.onError?.(msg);
    }
    return { played: false, error: msg };
  }
}
