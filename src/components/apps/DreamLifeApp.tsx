import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import {
  Camera,
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  Gift,
  Hand,
  Heart,
  RotateCcw,
  Send,
  Sparkles,
  Upload,
  User,
  Volume2,
} from 'lucide-react';
import {
  BlockedChannelsState,
  BrowserHistoryItem,
  CharacterCard,
  ChatMessage,
  ContactsMessage,
  DreamLifeCharAppearance,
  DreamLifeState,
  EngineConfig,
  MemoryItem,
  UserPersona,
  WeatherSnapshot,
  WorldbookEntry,
} from '../../types';
import { PhoneStatusBar } from '../PhoneStatusBar';
import { compressImageFile } from '../../utils/imageCompress';
import { buildRoleplayPrompt, cleanDialogueReply } from '../../utils/promptBuilder';
import { toCustomApiPayload } from '../../utils/apiClient';
import { playTomodachiVoice } from '../../utils/sound';
import {
  buildDreamIslandEnvironment,
  buildTomodachiCharacter3D,
  CharacterExpression,
  detectSoftwareWebGL,
  disposeObject3D,
  DreamIslandRig,
  TomodachiCharacterRig,
} from './dreamLife3D';

interface DreamLifeAppProps {
  timeText: string;
  activeCharacter: CharacterCard;
  userPersona: UserPersona;
  worldbook: WorldbookEntry[];
  memories: MemoryItem[];
  engine: EngineConfig;
  wechatMessages: ChatMessage[];
  companionMessages: ChatMessage[];
  contactsMessages: ContactsMessage[];
  browserHistory: BrowserHistoryItem[];
  blockedChannels?: BlockedChannelsState;
  weatherSnapshot?: WeatherSnapshot;
  moodScore?: number;
  dreamLifeState: DreamLifeState;
  onUpdateDreamLifeState: (updater: (prev: DreamLifeState) => DreamLifeState) => void;
  onBack: () => void;
}

const DEFAULT_LOAD_LOOK: DreamLifeCharAppearance = {
  faceShape: 'sharp',
  hairStyle: 'side_part',
  hairColor: '#C8CBD4',
  skinTone: '#FCE7DC',
  eyeStyle: 'sharp',
  eyeColor: '#7C5CBF',
  outfitStyle: 'blazer',
  outfitColor: '#1E2430',
  bottomColor: '#171921',
  accessory: 'right_earring',
  heightScale: 1.07,
};

const DEFAULT_USER_LOOK: DreamLifeCharAppearance = {
  faceShape: 'oval',
  hairStyle: 'long_straight',
  hairColor: '#23212C',
  skinTone: '#FFE9DE',
  eyeStyle: 'gentle',
  eyeColor: '#2B2433',
  outfitStyle: 'knit_sweater',
  outfitColor: '#F4EFE6',
  bottomColor: '#3B3D47',
  accessory: 'none',
  heightScale: 0.96,
};

const FACE_SHAPES: Array<{ id: DreamLifeCharAppearance['faceShape']; label: string }> = [
  { id: 'oval', label: '鹅蛋脸' },
  { id: 'round', label: '甜润圆脸' },
  { id: 'sharp', label: '清冷立体' },
];

const EYE_STYLES: Array<{ id: DreamLifeCharAppearance['eyeStyle']; label: string }> = [
  { id: 'gentle', label: '温柔杏眼' },
  { id: 'sharp', label: '锐利冷眸' },
  { id: 'cat', label: '微挑猫眼' },
  { id: 'sparkle', label: '星光亮眼' },
  { id: 'sleepy', label: '慵懒半垂' },
];

const HAIR_STYLES: Array<{ id: DreamLifeCharAppearance['hairStyle']; label: string }> = [
  { id: 'side_part', label: '偏分碎发' },
  { id: 'short_messy', label: '微卷短发' },
  { id: 'long_straight', label: '披肩长发' },
  { id: 'bob', label: '齐颌波波' },
  { id: 'twintails', label: '元气双马尾' },
  { id: 'ponytail', label: '高马尾' },
];

const OUTFIT_STYLES: Array<{ id: DreamLifeCharAppearance['outfitStyle']; label: string }> = [
  { id: 'blazer', label: '学院西装' },
  { id: 'knit_sweater', label: '温柔针织' },
  { id: 'hoodie', label: '宽松卫衣' },
  { id: 'trench_coat', label: '长款风衣' },
  { id: 'dress_skirt', label: '百褶裙装' },
];

const ACCESSORIES: Array<{ id: DreamLifeCharAppearance['accessory']; label: string }> = [
  { id: 'none', label: '无配饰' },
  { id: 'right_earring', label: '右耳黑曜石' },
  { id: 'glasses', label: '细框眼镜' },
  { id: 'headphones', label: '头戴耳机' },
  { id: 'beret', label: '贝雷帽' },
];

const HAIR_COLORS = ['#C8CBD4', '#23212C', '#5C4033', '#9A7B5C', '#E6C89F', '#D9779B', '#7B8FA6'];
const EYE_COLORS = ['#7C5CBF', '#2B2433', '#4B7F52', '#3B82F6', '#9D5C48', '#D97706'];
const SKIN_TONES = ['#FFF0E8', '#FCE7DC', '#F5D5C0', '#E8BC9E'];
const OUTFIT_COLORS = ['#1E2430', '#F4EFE6', '#3F3F46', '#475569', '#831843', '#312E81', '#58725A'];

const THOUGHT_PROMPTS: Array<{ icon: string; label: string; prompt: string }> = [
  { icon: '💬', label: '在想什么？', prompt: '我看你站在那发呆，在想什么呢？' },
  { icon: '🌊', label: '吹吹海风', prompt: '要不要一起去木栈道那边吹吹海风？' },
  { icon: '🎁', label: '小礼物', prompt: '给你带了点小点心，过来尝一口？' },
  { icon: '🎵', label: '心情不错', prompt: '今天小岛的天气很好，你心情怎么样？' },
];

// Reusable scratch vectors (zero per-frame allocations)
const _v3A = new THREE.Vector3();
const _v3B = new THREE.Vector3();
const _camFwd = new THREE.Vector3();
const _camRight = new THREE.Vector3();
const _projVec = new THREE.Vector3();

function mapLegacyLook(state: DreamLifeState): DreamLifeCharAppearance {
  const base = { ...DEFAULT_USER_LOOK };
  if (state.faceId === 'round' || state.faceId === 'sharp' || state.faceId === 'oval') {
    base.faceShape = state.faceId;
  }
  if (state.eyesId === 'cat' || state.eyesId === 'sparkle') {
    base.eyeStyle = state.eyesId;
  }
  if (state.hairId === 'bob_chestnut') {
    base.hairStyle = 'bob';
    base.hairColor = '#6D4C3D';
  } else if (state.hairId === 'twintail_silver') {
    base.hairStyle = 'twintails';
    base.hairColor = '#9CA3AF';
  } else if (state.hairId === 'short_ash') {
    base.hairStyle = 'short_messy';
    base.hairColor = '#8C6E58';
  }
  if (state.outfitId === 'school_blazer') {
    base.outfitStyle = 'blazer';
    base.outfitColor = '#1E293B';
  } else if (state.outfitId === 'hoodie_casual') {
    base.outfitStyle = 'hoodie';
    base.outfitColor = '#E4E4E7';
  } else if (state.outfitId === 'black_coat') {
    base.outfitStyle = 'trench_coat';
    base.outfitColor = '#27272A';
  }
  return base;
}

export const DreamLifeApp: React.FC<DreamLifeAppProps> = ({
  timeText,
  activeCharacter,
  userPersona,
  worldbook,
  memories,
  engine,
  wechatMessages,
  companionMessages,
  contactsMessages,
  browserHistory,
  blockedChannels,
  weatherSnapshot,
  moodScore,
  dreamLifeState,
  onUpdateDreamLifeState,
  onBack,
}) => {
  const userLook = useMemo<DreamLifeCharAppearance>(
    () => ({ ...mapLegacyLook(dreamLifeState), ...(dreamLifeState.userLook || {}) }),
    [dreamLifeState]
  );
  const loadLook = useMemo<DreamLifeCharAppearance>(
    () => ({ ...DEFAULT_LOAD_LOOK, ...(dreamLifeState.loadLook || {}) }),
    [dreamLifeState.loadLook]
  );

  const [showCustomDrawer, setShowCustomDrawer] = useState(false);
  const [editTarget, setEditTarget] = useState<'load' | 'user'>('load');
  const [hudExpanded, setHudExpanded] = useState(true);
  const [speechBubble, setSpeechBubble] = useState<{ sender: 'user' | 'load'; text: string } | null>({
    sender: 'load',
    text: '过来吧，小岛今天很暖和，要牵手逛逛吗？',
  });
  const [thoughtIdx, setThoughtIdx] = useState(0);
  const [chatInput, setChatInput] = useState('');
  const [isTalking, setIsTalking] = useState(false);
  const [snapshotToast, setSnapshotToast] = useState(false);

  const mountRef = useRef<HTMLDivElement>(null);
  const photoInputRef = useRef<HTMLInputElement>(null);
  const loadBubbleRef = useRef<HTMLButtonElement>(null);
  const userBubbleRef = useRef<HTMLDivElement>(null);

  const joyVecRef = useRef({ dx: 0, dy: 0 });
  const [joyKnob, setJoyKnob] = useState({ x: 0, y: 0 });
  const joyCenterRef = useRef<{ x: number; y: number } | null>(null);

  // Refs synced to 3D render loop (never tear down renderer on React re-renders)
  const latestStateRef = useRef(dreamLifeState);
  latestStateRef.current = dreamLifeState;
  const userLookRef = useRef(userLook);
  userLookRef.current = userLook;
  const loadLookRef = useRef(loadLook);
  loadLookRef.current = loadLook;

  const sceneRefs = useRef<{
    scene: THREE.Scene;
    renderer: THREE.WebGLRenderer;
    camera: THREE.PerspectiveCamera;
    controls: OrbitControls;
    island: DreamIslandRig;
    userRig: TomodachiCharacterRig | null;
    loadRig: TomodachiCharacterRig | null;
    anisotropy: number;
    castShadow: boolean;
    userPos: THREE.Vector3;
    loadPos: THREE.Vector3;
    userYaw: number;
    loadYaw: number;
    loadJumpT: number;
    userJumpT: number;
    loadExprUntil: number;
    focusTarget: 'pair' | 'load' | 'user';
    loadWanderTarget: THREE.Vector3;
    loadWanderWaitUntil: number;
  } | null>(null);

  const dialogueTriggerRef = useRef<(text: string) => void>(() => {});

  // Rotate Tomodachi thought icon periodically
  useEffect(() => {
    const id = window.setInterval(() => {
      setThoughtIdx((i) => (i + 1) % THOUGHT_PROMPTS.length);
    }, 9500);
    return () => window.clearInterval(id);
  }, []);

  // Main Three.js WebGL Mount & Continuous Loop
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 320);
    renderer.setSize(width, height, false);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 220);
    camera.position.set(0, 3.8, 8.2);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.08;
    controls.enablePan = false;
    controls.minDistance = 2.6;
    controls.maxDistance = 14.5;
    controls.minPolarAngle = 0.25;
    controls.maxPolarAngle = Math.PI * 0.455;
    controls.target.set(0, 0.95, 0);
    controls.update();

    const island = buildDreamIslandEnvironment(scene, renderer, isSoftwareGl);
    const anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), isSoftwareGl ? 2 : 8);
    const castShadow = !isSoftwareGl;

    const initUserX = ((latestStateRef.current.userPos?.x ?? 40) - 50) * 0.11;
    const initUserZ = ((latestStateRef.current.userPos?.y ?? 58) - 50) * 0.11;
    const initLoadX = ((latestStateRef.current.loadPos?.x ?? 60) - 50) * 0.11;
    const initLoadZ = ((latestStateRef.current.loadPos?.y ?? 56) - 50) * 0.11;

    const userRig = buildTomodachiCharacter3D(userLookRef.current, {
      characterId: 'user',
      anisotropy,
      castShadow,
      photoUrl: latestStateRef.current.photoUrl,
      isPhotoCutout: latestStateRef.current.userAvatarMode === 'photo',
    });
    userRig.root.position.set(initUserX, 0, initUserZ);
    scene.add(userRig.root);

    const loadRig = buildTomodachiCharacter3D(loadLookRef.current, {
      characterId: 'load',
      anisotropy,
      castShadow,
    });
    loadRig.root.position.set(initLoadX, 0, initLoadZ);
    scene.add(loadRig.root);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const refBundle = {
      scene,
      renderer,
      camera,
      controls,
      island,
      userRig,
      loadRig,
      anisotropy,
      castShadow,
      userPos: new THREE.Vector3(initUserX, 0, initUserZ),
      loadPos: new THREE.Vector3(initLoadX, 0, initLoadZ),
      userYaw: 0,
      loadYaw: -0.35,
      loadJumpT: 0,
      userJumpT: 0,
      loadExprUntil: 0,
      focusTarget: 'pair' as 'pair' | 'load' | 'user',
      loadWanderTarget: new THREE.Vector3(initLoadX, 0, initLoadZ),
      loadWanderWaitUntil: performance.now() + 2500,
    };
    sceneRefs.current = refBundle;

    // ResizeObserver for crisp viewport sizing
    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (!rect || rect.width < 10 || rect.height < 10) return;
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
      renderer.setSize(rect.width, rect.height, false);
    });
    ro.observe(container);

    // Raycast tap detection (separated cleanly from camera drag)
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let downX = 0;
    let downY = 0;
    const onPointerDown = (ev: PointerEvent) => {
      downX = ev.clientX;
      downY = ev.clientY;
    };
    const onPointerUp = (ev: PointerEvent) => {
      if (Math.hypot(ev.clientX - downX, ev.clientY - downY) > 8) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const targets: THREE.Object3D[] = [];
      if (refBundle.loadRig) targets.push(refBundle.loadRig.root);
      if (refBundle.userRig) targets.push(refBundle.userRig.root);
      const hits = raycaster.intersectObjects(targets, true);
      if (hits.length > 0) {
        let cur: THREE.Object3D | null = hits[0].object;
        while (cur && !cur.userData.characterId) {
          cur = cur.parent;
        }
        const cid = cur?.userData.characterId;
        if (cid === 'load') {
          refBundle.loadJumpT = 1.0;
          refBundle.loadExprUntil = performance.now() + 3000;
          refBundle.loadRig?.setExpression('happy');
          const tapLines = latestStateRef.current.holdingHands
            ? ['抓着我的手还要戳我？', '嗯？怎么忽然凑这么近看我？', '牵着呢，没松开。']
            : ['叫我有事吗？', '看什么呢，过来站近点。', '小岛的风还挺舒服的。'];
          const pick = tapLines[Math.floor(Math.random() * tapLines.length)];
          setSpeechBubble({ sender: 'load', text: pick });
          playTomodachiVoice(pick);
        } else if (cid === 'user') {
          refBundle.userJumpT = 1.0;
          refBundle.userRig?.setExpression('happy');
        }
      }
    };
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    // Scenic waypoints for Load's autonomous Tomodachi Life roaming
    const wanderPoints = [
      new THREE.Vector3(2.5, 0, -0.9), // near park bench
      new THREE.Vector3(-2.6, 0, -1.6), // cottage porch
      new THREE.Vector3(0.4, 0, 7.6), // pier entrance
      new THREE.Vector3(-1.8, 0, 2.5), // plaza west
      new THREE.Vector3(1.9, 0, 2.2), // plaza east
    ];

    // Software WebGL frame pacer
    const gl = renderer.getContext();
    let timerId = 0;
    let rafId = 0;
    let disposed = false;
    let prevTime = performance.now();
    let walkPhaseUser = 0;
    let walkPhaseLoad = 0;

    const afterDraw = (fn: () => void) => {
      if (disposed) return;
      if (!isSoftwareGl) {
        rafId = window.requestAnimationFrame(fn);
        return;
      }
      if (gl && 'fenceSync' in gl) {
        const wgl2 = gl as WebGL2RenderingContext;
        const sync = wgl2.fenceSync(wgl2.SYNC_GPU_COMMANDS_COMPLETE, 0);
        if (sync) wgl2.deleteSync(sync);
      }
      timerId = window.setTimeout(fn, 80);
    };

    const projectHeadToOverlay = (
      worldPos: THREE.Vector3,
      localHeadY: number,
      el: HTMLElement | null,
      offsetX = 0
    ) => {
      if (!el) return;
      _projVec.set(worldPos.x, worldPos.y + localHeadY + 0.16, worldPos.z);
      _projVec.project(camera);
      if (_projVec.z > 1 || _projVec.z < -1) {
        el.style.opacity = '0';
        return;
      }
      const w = renderer.domElement.clientWidth;
      const h = renderer.domElement.clientHeight;
      const sx = (_projVec.x * 0.5 + 0.5) * w + offsetX;
      const sy = (-_projVec.y * 0.5 + 0.5) * h;
      el.style.opacity = '1';
      el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -100%)`;
    };

    const clampIslandBounds = (pos: THREE.Vector3) => {
      // Allow walking onto wooden pier (+Z corridor) OR grassy island radius <= 8.5
      const inPierCorridor = pos.z > 6.5 && pos.z < 12.2 && Math.abs(pos.x) < 0.85;
      if (inPierCorridor) return;
      const dist = Math.hypot(pos.x, pos.z);
      if (dist > 8.4) {
        const s = 8.4 / dist;
        pos.x *= s;
        pos.z *= s;
      }
    };

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - prevTime) / 1000, 0.1);
      prevTime = now;

      const uRig = refBundle.userRig;
      const lRig = refBundle.loadRig;
      const holding = latestStateRef.current.holdingHands;

      // 1. User Joystick Movement (camera-relative XZ steering)
      const { dx, dy } = joyVecRef.current;
      const joyMag = Math.hypot(dx, dy);
      let userSpeed = 0;
      if (joyMag > 0.06) {
        camera.getWorldDirection(_camFwd);
        _camFwd.y = 0;
        if (_camFwd.lengthSq() < 0.001) _camFwd.set(0, 0, -1);
        _camFwd.normalize();
        _camRight.set(-_camFwd.z, 0, _camFwd.x);

        _v3A.set(0, 0, 0).addScaledVector(_camRight, dx).addScaledVector(_camFwd, -dy);
        if (_v3A.lengthSq() > 0.0001) {
          _v3A.normalize();
          userSpeed = 3.1 * Math.min(1, joyMag);
          const stepX = _v3A.x * userSpeed * dt;
          const stepZ = _v3A.z * userSpeed * dt;
          refBundle.userPos.x += stepX;
          refBundle.userPos.z += stepZ;
          clampIslandBounds(refBundle.userPos);

          const targetYaw = Math.atan2(_v3A.x, _v3A.z);
          // Shortest angle damp
          let diff = targetYaw - refBundle.userYaw;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          refBundle.userYaw += diff * Math.min(1, dt * 11);

          // Shift camera & OrbitControls target gently along with player
          if (refBundle.focusTarget !== 'load') {
            controls.target.x += stepX * 0.72;
            controls.target.z += stepZ * 0.72;
            camera.position.x += stepX * 0.72;
            camera.position.z += stepZ * 0.72;
          }
        }
      }

      // 2. Load Movement (Hand-Holding Pair vs Autonomous Tomodachi Roaming)
      let loadSpeed = 0;
      if (holding) {
        // Position Load snugly shoulder-to-shoulder to User's right (+X in local facing frame)
        const sideOffset = 0.62;
        const rightX = Math.cos(refBundle.userYaw);
        const rightZ = -Math.sin(refBundle.userYaw);
        _v3B.set(
          refBundle.userPos.x + rightX * sideOffset,
          0,
          refBundle.userPos.z + rightZ * sideOffset
        );
        const distToSlot = refBundle.loadPos.distanceTo(_v3B);
        if (distToSlot > 0.03) {
          const prevX = refBundle.loadPos.x;
          const prevZ = refBundle.loadPos.z;
          refBundle.loadPos.x = THREE.MathUtils.damp(refBundle.loadPos.x, _v3B.x, 7.5, dt);
          refBundle.loadPos.z = THREE.MathUtils.damp(refBundle.loadPos.z, _v3B.z, 7.5, dt);
          clampIslandBounds(refBundle.loadPos);
          loadSpeed = Math.hypot(refBundle.loadPos.x - prevX, refBundle.loadPos.z - prevZ) / Math.max(dt, 0.001);
        }
        let diff = refBundle.userYaw - refBundle.loadYaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        refBundle.loadYaw += diff * Math.min(1, dt * 9);
      } else {
        // Autonomous Tomodachi wandering
        const distToGoal = refBundle.loadPos.distanceTo(refBundle.loadWanderTarget);
        if (distToGoal > 0.18) {
          _v3B.subVectors(refBundle.loadWanderTarget, refBundle.loadPos);
          _v3B.y = 0;
          _v3B.normalize();
          loadSpeed = 1.45;
          refBundle.loadPos.x += _v3B.x * loadSpeed * dt;
          refBundle.loadPos.z += _v3B.z * loadSpeed * dt;
          clampIslandBounds(refBundle.loadPos);
          const targetYaw = Math.atan2(_v3B.x, _v3B.z);
          let diff = targetYaw - refBundle.loadYaw;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          refBundle.loadYaw += diff * Math.min(1, dt * 6);
        } else {
          // Idle look toward User gently
          const lookYaw = Math.atan2(
            refBundle.userPos.x - refBundle.loadPos.x,
            refBundle.userPos.z - refBundle.loadPos.z
          );
          let diff = lookYaw - refBundle.loadYaw;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          refBundle.loadYaw += diff * Math.min(1, dt * 2.5);

          if (now > refBundle.loadWanderWaitUntil) {
            const nextSpot = wanderPoints[Math.floor(Math.random() * wanderPoints.length)];
            // Occasionally walk near user
            if (Math.random() < 0.35) {
              refBundle.loadWanderTarget.set(
                refBundle.userPos.x + (Math.random() > 0.5 ? 1.2 : -1.2),
                0,
                refBundle.userPos.z + (Math.random() - 0.5) * 1.0
              );
              clampIslandBounds(refBundle.loadWanderTarget);
            } else {
              refBundle.loadWanderTarget.copy(nextSpot);
            }
            refBundle.loadWanderWaitUntil = now + 4200 + Math.random() * 4500;
          }
        }
      }

      // 3. Camera Target Focusing (when editing Load / User in 3D drawer)
      if (refBundle.focusTarget === 'load') {
        controls.target.x = THREE.MathUtils.damp(controls.target.x, refBundle.loadPos.x, 6, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, 1.05, 6, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, refBundle.loadPos.z, 6, dt);
      } else if (refBundle.focusTarget === 'user') {
        controls.target.x = THREE.MathUtils.damp(controls.target.x, refBundle.userPos.x, 6, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, 1.0, 6, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, refBundle.userPos.z, 6, dt);
      }

      // 4. Articulated Character Limb & Jump Animations
      if (refBundle.userJumpT > 0) {
        refBundle.userJumpT = Math.max(0, refBundle.userJumpT - dt * 2.4);
      }
      if (refBundle.loadJumpT > 0) {
        refBundle.loadJumpT = Math.max(0, refBundle.loadJumpT - dt * 2.4);
      }
      if (lRig && refBundle.loadExprUntil > 0 && now > refBundle.loadExprUntil) {
        refBundle.loadExprUntil = 0;
        lRig.setExpression(holding ? 'blush' : 'smile');
      }

      const animateCharacter = (
        rig: TomodachiCharacterRig | null,
        pos: THREE.Vector3,
        yaw: number,
        speed: number,
        jumpT: number,
        isLeftPartner: boolean,
        phaseAcc: number
      ): number => {
        if (!rig) return phaseAcc;
        const moving = speed > 0.15;
        const nextPhase = moving ? phaseAcc + dt * (5.5 + speed * 1.4) : 0;
        const jumpHeight = jumpT > 0 ? Math.sin(jumpT * Math.PI) * 0.42 : 0;

        rig.root.position.set(pos.x, jumpHeight, pos.z);
        rig.root.rotation.y = yaw;
        rig.contactShadow.position.y = 0.025 - jumpHeight * 0.85;
        rig.contactShadow.scale.setScalar(1 - jumpHeight * 0.4);

        if (rig.isPhotoStandee) {
          rig.torsoPivot.rotation.z = moving ? Math.sin(nextPhase) * 0.06 : Math.sin(now * 0.002) * 0.015;
          return nextPhase;
        }

        const stride = moving ? Math.sin(nextPhase) * 0.55 : 0;
        rig.leftLegPivot.rotation.x = THREE.MathUtils.damp(rig.leftLegPivot.rotation.x, stride, 14, dt);
        rig.rightLegPivot.rotation.x = THREE.MathUtils.damp(rig.rightLegPivot.rotation.x, -stride, 14, dt);

        // Idle subtle breathing bob
        rig.torsoPivot.position.y = 0.54 + (moving ? Math.abs(Math.sin(nextPhase)) * 0.04 : Math.sin(now * 0.0028) * 0.014);
        rig.headPivot.rotation.z = moving ? Math.sin(nextPhase) * 0.03 : Math.sin(now * 0.0018) * 0.025;

        // Arm swing or linked hands
        if (holding) {
          if (isLeftPartner) {
            // User on left extends left arm (-X) toward Load? Wait: Load is at +X right side!
            // User's right side is +X (rightArmPivot -> wait check buildArm: leftArmPivot is -X, rightArmPivot is +X!)
            // Since Load is at user's +X (rightArmPivot side), User extends rightArmPivot (+X) slightly outward/forward
            // and Load extends leftArmPivot (-X) inward toward User!
            rig.rightArmPivot.rotation.z = THREE.MathUtils.damp(rig.rightArmPivot.rotation.z, 0.42, 10, dt);
            rig.rightArmPivot.rotation.x = THREE.MathUtils.damp(rig.rightArmPivot.rotation.x, -0.18, 10, dt);
            rig.leftArmPivot.rotation.z = THREE.MathUtils.damp(rig.leftArmPivot.rotation.z, -0.06, 10, dt);
            rig.leftArmPivot.rotation.x = THREE.MathUtils.damp(rig.leftArmPivot.rotation.x, -stride * 0.6, 12, dt);
          } else {
            rig.leftArmPivot.rotation.z = THREE.MathUtils.damp(rig.leftArmPivot.rotation.z, -0.42, 10, dt);
            rig.leftArmPivot.rotation.x = THREE.MathUtils.damp(rig.leftArmPivot.rotation.x, -0.18, 10, dt);
            rig.rightArmPivot.rotation.z = THREE.MathUtils.damp(rig.rightArmPivot.rotation.z, 0.06, 10, dt);
            rig.rightArmPivot.rotation.x = THREE.MathUtils.damp(rig.rightArmPivot.rotation.x, stride * 0.6, 12, dt);
          }
        } else {
          const wave = jumpT > 0 ? Math.sin(jumpT * Math.PI * 2) * 0.9 - 1.2 : 0;
          rig.leftArmPivot.rotation.z = THREE.MathUtils.damp(rig.leftArmPivot.rotation.z, -0.06, 10, dt);
          rig.rightArmPivot.rotation.z = THREE.MathUtils.damp(
            rig.rightArmPivot.rotation.z,
            jumpT > 0 ? 1.4 : 0.06,
            10,
            dt
          );
          rig.leftArmPivot.rotation.x = THREE.MathUtils.damp(rig.leftArmPivot.rotation.x, -stride * 0.75, 12, dt);
          rig.rightArmPivot.rotation.x = THREE.MathUtils.damp(
            rig.rightArmPivot.rotation.x,
            jumpT > 0 ? wave : stride * 0.75,
            12,
            dt
          );
        }

        return nextPhase;
      };

      walkPhaseUser = animateCharacter(uRig, refBundle.userPos, refBundle.userYaw, userSpeed, refBundle.userJumpT, true, walkPhaseUser);
      walkPhaseLoad = animateCharacter(lRig, refBundle.loadPos, refBundle.loadYaw, loadSpeed, refBundle.loadJumpT, false, walkPhaseLoad);

      // 5. Floating 3D Heart Prop between linked hands when holdingHands
      if (holding) {
        island.heartProp.visible = true;
        island.heartProp.position.set(
          (refBundle.userPos.x + refBundle.loadPos.x) * 0.5,
          1.12 + Math.sin(now * 0.0045) * 0.09,
          (refBundle.userPos.z + refBundle.loadPos.z) * 0.5
        );
        island.heartProp.rotation.y = now * 0.0022;
      } else {
        island.heartProp.visible = false;
      }

      // 6. Gentle Ocean Scroll & Sky Cloud Drift
      const waterMat = island.waterMesh.material as THREE.MeshStandardMaterial;
      if (waterMat.map) {
        waterMat.map.offset.x = (now * 0.00003) % 1;
        waterMat.map.offset.y = (now * 0.00002) % 1;
      }
      island.cloudGroup.position.x = Math.sin(now * 0.00018) * 1.4;

      controls.update();
      renderer.render(scene, camera);

      // 7. Project 3D Head Anchors -> DOM Thought/Tag Overlays
      if (lRig) {
        projectHeadToOverlay(refBundle.loadPos, lRig.headAnchorLocalY, loadBubbleRef.current);
      }
      if (uRig) {
        projectHeadToOverlay(refBundle.userPos, uRig.headAnchorLocalY, userBubbleRef.current);
      }

      afterDraw(tick);
    };

    afterDraw(tick);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
      ro.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      controls.dispose();
      island.envRT.dispose();
      island.pmremGenerator.dispose();
      disposeObject3D(scene);
      renderer.dispose();
      renderer.domElement.remove();
      sceneRefs.current = null;
    };
  }, []);

  // Hot-rebuild User 3D character whenever appearance or photo changes
  useEffect(() => {
    const bundle = sceneRefs.current;
    if (!bundle) return;
    if (bundle.userRig) {
      bundle.scene.remove(bundle.userRig.root);
      disposeObject3D(bundle.userRig.root);
    }
    const nextRig = buildTomodachiCharacter3D(userLook, {
      characterId: 'user',
      anisotropy: bundle.anisotropy,
      castShadow: bundle.castShadow,
      photoUrl: dreamLifeState.photoUrl,
      isPhotoCutout: dreamLifeState.userAvatarMode === 'photo',
    });
    nextRig.root.position.copy(bundle.userPos);
    nextRig.root.rotation.y = bundle.userYaw;
    bundle.scene.add(nextRig.root);
    bundle.userRig = nextRig;
  }, [userLook, dreamLifeState.userAvatarMode, dreamLifeState.photoUrl]);

  // Hot-rebuild Load 3D character whenever Load appearance changes
  useEffect(() => {
    const bundle = sceneRefs.current;
    if (!bundle) return;
    if (bundle.loadRig) {
      bundle.scene.remove(bundle.loadRig.root);
      disposeObject3D(bundle.loadRig.root);
    }
    const nextRig = buildTomodachiCharacter3D(loadLook, {
      characterId: 'load',
      anisotropy: bundle.anisotropy,
      castShadow: bundle.castShadow,
    });
    nextRig.root.position.copy(bundle.loadPos);
    nextRig.root.rotation.y = bundle.loadYaw;
    bundle.scene.add(nextRig.root);
    bundle.loadRig = nextRig;
  }, [loadLook]);

  // Update camera focus target when switching drawer tab
  useEffect(() => {
    const bundle = sceneRefs.current;
    if (!bundle) return;
    if (showCustomDrawer) {
      bundle.focusTarget = editTarget;
    } else {
      bundle.focusTarget = 'pair';
    }
  }, [showCustomDrawer, editTarget]);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageFile(file, 480, 0.85);
      onUpdateDreamLifeState((prev) => ({
        ...prev,
        userAvatarMode: 'photo',
        photoUrl: compressed,
      }));
    } catch {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          onUpdateDreamLifeState((prev) => ({
            ...prev,
            userAvatarMode: 'photo',
            photoUrl: reader.result as string,
          }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerTomodachiDialogue = async (promptText: string, exprHint: CharacterExpression = 'smile') => {
    if (!promptText.trim() || isTalking) return;
    setIsTalking(true);
    setSpeechBubble({ sender: 'user', text: promptText.trim() });

    const bundle = sceneRefs.current;
    if (bundle) {
      bundle.loadJumpT = 0.85;
      bundle.loadExprUntil = performance.now() + 4500;
      bundle.loadRig?.setExpression(exprHint);
    }

    try {
      const assembled = buildRoleplayPrompt(
        activeCharacter,
        userPersona,
        worldbook,
        memories,
        wechatMessages,
        engine,
        promptText,
        {
          strictDialogueOnly: true,
          disableBilingualFormat: true,
          weatherSnapshot,
          moodScore,
          companionMessages,
          contactsMessages,
          browserHistory,
          blockedChannels,
        }
      );

      const sys = [
        assembled.systemInstruction,
        `【3D小世界海岛生活（朋友收集模式）】`,
        `现在你和「${userPersona.name}」正在3D海风小岛上一起生活、散步，目前牵手状态：${
          dreamLifeState.holdingHands ? '正十指相扣牵着手走在一起' : '在广场和小屋旁边自由互动'
        }。`,
        `请用简短生动、贴合人设的纯中文口语回应对方（1句话，10~24字），不许用括号动作描写。`,
      ].join('\n');

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: sys,
          history: [{ role: 'user', text: promptText }],
          bilingualWechat: false,
          thinkingLevel: engine.thinkingLevel,
          customConfig: toCustomApiPayload(engine),
        }),
      });
      const data = await res.json();
      const cleaned =
        cleanDialogueReply(String(data?.reply || '').replace(/\|\|\|/g, ' ').trim()) ||
        (dreamLifeState.holdingHands
          ? '手心很暖和呢，我们再多逛一会吧。'
          : '嗯？想让我牵你的手一起走吗？');
      setSpeechBubble({ sender: 'load', text: cleaned });
      playTomodachiVoice(cleaned);
    } catch {
      const fallback = dreamLifeState.holdingHands
        ? '牵着手慢慢走的感觉还真不赖。'
        : '随时叫我，我就在这片草地上等你。';
      setSpeechBubble({ sender: 'load', text: fallback });
      playTomodachiVoice(fallback);
    } finally {
      setIsTalking(false);
    }
  };
  dialogueTriggerRef.current = triggerTomodachiDialogue;

  const handleToggleHandHold = () => {
    const nextHold = !dreamLifeState.holdingHands;
    const bundle = sceneRefs.current;
    if (bundle) {
      bundle.loadJumpT = 0.7;
      bundle.loadExprUntil = performance.now() + 3600;
      bundle.loadRig?.setExpression(nextHold ? 'blush' : 'smile');
      if (!nextHold) {
        // Persist approximate 2D fallback coordinates when releasing
        onUpdateDreamLifeState((prev) => ({
          ...prev,
          holdingHands: false,
          userPos: {
            x: Math.round(50 + bundle.userPos.x / 0.11),
            y: Math.round(50 + bundle.userPos.z / 0.11),
          },
          loadPos: {
            x: Math.round(50 + bundle.loadPos.x / 0.11),
            y: Math.round(50 + bundle.loadPos.z / 0.11),
          },
        }));
      } else {
        onUpdateDreamLifeState((prev) => ({ ...prev, holdingHands: true }));
      }
    } else {
      onUpdateDreamLifeState((prev) => ({ ...prev, holdingHands: nextHold }));
    }

    const line = nextHold
      ? '抓稳了，这下你走去哪我都跟着你。'
      : '先松开一下下，不过视线还是落在你身上。';
    setSpeechBubble({ sender: 'load', text: line });
    playTomodachiVoice(line);
  };

  const handleResetCamera = () => {
    const bundle = sceneRefs.current;
    if (!bundle) return;
    bundle.focusTarget = 'pair';
    bundle.controls.target.set(bundle.userPos.x, 0.95, bundle.userPos.z);
    bundle.camera.position.set(bundle.userPos.x, 3.8, bundle.userPos.z + 7.4);
    bundle.controls.update();
  };

  const handleSnapshot = () => {
    const bundle = sceneRefs.current;
    if (!bundle) return;
    bundle.loadJumpT = 1.0;
    bundle.userJumpT = 1.0;
    bundle.loadRig?.setExpression('happy');
    bundle.userRig?.setExpression('happy');
    setSnapshotToast(true);
    playTomodachiVoice('笑一个，留住今天。');
    window.setTimeout(() => setSnapshotToast(false), 2200);
  };

  const updateCurrentLook = (patch: Partial<DreamLifeCharAppearance>) => {
    if (editTarget === 'load') {
      onUpdateDreamLifeState((prev) => ({
        ...prev,
        loadLook: { ...DEFAULT_LOAD_LOOK, ...(prev.loadLook || {}), ...patch },
      }));
    } else {
      onUpdateDreamLifeState((prev) => ({
        ...prev,
        userAvatarMode: 'custom',
        userLook: { ...mapLegacyLook(prev), ...(prev.userLook || {}), ...patch },
      }));
    }
  };

  const activeLook = editTarget === 'load' ? loadLook : userLook;
  const activeThought = THOUGHT_PROMPTS[thoughtIdx];

  return (
    <div className="flex-1 flex flex-col bg-[#CBE9FF] text-zinc-900 overflow-hidden relative">
      <PhoneStatusBar timeText={timeText} />

      {/* Header */}
      <div className="px-3 py-2 bg-white border-b border-zinc-200 flex items-center justify-between gap-2 shrink-0 z-20">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-0.5 text-xs font-bold text-zinc-700 hover:text-zinc-950"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>桌面</span>
        </button>
        <div className="text-[13px] font-extrabold text-zinc-900">小世界 · 3D 梦想岛</div>
        <button
          type="button"
          onClick={() => {
            setEditTarget('load');
            setShowCustomDrawer((v) => !v);
          }}
          className="px-2.5 py-1 rounded-full bg-zinc-900 text-white text-[11px] font-bold inline-flex items-center gap-1"
        >
          <User className="w-3 h-3" />
          <span>{showCustomDrawer ? '收起捏脸' : '捏形象'}</span>
        </button>
      </div>

      {/* 3D WebGL Interactive Island Stage */}
      <div className="relative flex-1 overflow-hidden bg-[#CBE9FF]">
        {/* Three.js Canvas Mount */}
        <div ref={mountRef} className="absolute inset-0 touch-none" />

        {/* Projected 3D Overhead Thought / Nameplate Badges (Zero backdrop-blur over WebGL) */}
        <button
          ref={loadBubbleRef}
          type="button"
          onClick={() => triggerTomodachiDialogue(activeThought.prompt, 'happy')}
          style={{ left: 0, top: 0, opacity: 0 }}
          className="absolute z-10 px-2 py-0.5 rounded-full bg-white border border-zinc-200 shadow-md text-[10px] font-extrabold text-zinc-900 inline-flex items-center gap-1 hover:bg-amber-50 whitespace-nowrap"
        >
          <span>{activeThought.icon}</span>
          <span>{activeCharacter.nickname || activeCharacter.name}</span>
          <span className="text-[9px] text-zinc-500 font-semibold">· {activeThought.label}</span>
        </button>

        <div
          ref={userBubbleRef}
          style={{ left: 0, top: 0, opacity: 0 }}
          className="absolute z-10 px-2 py-0.5 rounded-full bg-zinc-900/90 text-white text-[9.5px] font-bold shadow pointer-events-none whitespace-nowrap"
        >
          {userPersona.name || '我'}
        </div>

        {/* Top Dialogue Speech Bubble */}
        {speechBubble && (
          <div className="absolute top-2.5 inset-x-3 z-10 flex justify-center pointer-events-none">
            <div
              className={`max-w-[92%] px-3 py-1.5 rounded-2xl shadow-lg border text-[11.5px] font-semibold flex items-center gap-1.5 ${
                speechBubble.sender === 'load'
                  ? 'bg-white text-zinc-900 border-zinc-200'
                  : 'bg-zinc-900 text-white border-zinc-800'
              }`}
            >
              {speechBubble.sender === 'load' && <Volume2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
              <span className="line-clamp-2">{speechBubble.text}</span>
            </div>
          </div>
        )}

        {/* Snapshot Saved Toast */}
        {snapshotToast && (
          <div className="absolute top-14 inset-x-0 z-20 flex justify-center pointer-events-none">
            <div className="px-3 py-1 rounded-full bg-emerald-600 text-white text-[11px] font-bold shadow-lg">
              📸 已拍下小世界双人合影！
            </div>
          </div>
        )}

        {/* Top-Right Compact Camera Reset & HUD Collapse Toggle */}
        {!showCustomDrawer && (
          <div className="absolute top-12 right-2.5 z-10 flex flex-col gap-1.5">
            <button
              type="button"
              onClick={handleResetCamera}
              title="重置视角"
              className="w-8 h-8 rounded-full bg-white border border-zinc-200 shadow-md flex items-center justify-center text-zinc-700 hover:text-zinc-950"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setHudExpanded((v) => !v)}
              title={hudExpanded ? '收起控制栏' : '展开控制栏'}
              className="w-8 h-8 rounded-full bg-white border border-zinc-200 shadow-md flex items-center justify-center text-zinc-700 hover:text-zinc-950"
            >
              {hudExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
            </button>
          </div>
        )}

        {/* Virtual Joystick & Quick Action Controls (hidden cleanly during 3D customization) */}
        {!showCustomDrawer && hudExpanded && (
          <>
            {/* Bottom-Left Virtual Joystick */}
            <div className="absolute bottom-3 left-3 z-10 flex flex-col items-center gap-1 select-none">
              <div
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  const rect = e.currentTarget.getBoundingClientRect();
                  joyCenterRef.current = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
                }}
                onPointerMove={(e) => {
                  if (!joyCenterRef.current) return;
                  const rawDx = e.clientX - joyCenterRef.current.x;
                  const rawDy = e.clientY - joyCenterRef.current.y;
                  const maxR = 28;
                  const dist = Math.hypot(rawDx, rawDy);
                  const clamped = dist > maxR ? maxR / dist : 1;
                  const kx = rawDx * clamped;
                  const ky = rawDy * clamped;
                  setJoyKnob({ x: kx, y: ky });
                  joyVecRef.current = { dx: kx / maxR, dy: ky / maxR };
                }}
                onPointerUp={() => {
                  joyCenterRef.current = null;
                  setJoyKnob({ x: 0, y: 0 });
                  joyVecRef.current = { dx: 0, dy: 0 };
                }}
                onPointerCancel={() => {
                  joyCenterRef.current = null;
                  setJoyKnob({ x: 0, y: 0 });
                  joyVecRef.current = { dx: 0, dy: 0 };
                }}
                className="w-20 h-20 rounded-full bg-white/85 border-2 border-zinc-200 shadow-lg flex items-center justify-center touch-none cursor-grab active:cursor-grabbing"
              >
                <div
                  style={{ transform: `translate(${joyKnob.x}px, ${joyKnob.y}px)` }}
                  className="w-8 h-8 rounded-full bg-zinc-900 border-2 border-white shadow-md"
                />
              </div>
              <span className="text-[9.5px] font-bold text-zinc-700 bg-white/90 px-2 py-0.5 rounded-full border border-zinc-200">
                拖动屏幕旋转 · 摇杆散步
              </span>
            </div>

            {/* Bottom-Right Tomodachi Action Cluster */}
            <div className="absolute bottom-3 right-3 z-10 flex flex-col items-end gap-1.5">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleSnapshot}
                  className="w-8 h-8 rounded-full bg-white border border-zinc-200 shadow-md flex items-center justify-center text-zinc-800 hover:bg-zinc-50"
                  title="合拍留念"
                >
                  <Camera className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  disabled={isTalking}
                  onClick={() => triggerTomodachiDialogue('送你一颗小糖果，快张嘴。', 'blush')}
                  className="w-8 h-8 rounded-full bg-white border border-zinc-200 shadow-md flex items-center justify-center text-rose-500 hover:bg-rose-50"
                  title="投喂互动"
                >
                  <Gift className="w-3.5 h-3.5" />
                </button>
              </div>
              <button
                type="button"
                onClick={handleToggleHandHold}
                className={`px-3 py-1.5 rounded-2xl text-[11.5px] font-extrabold shadow-md inline-flex items-center gap-1 transition-colors ${
                  dreamLifeState.holdingHands
                    ? 'bg-rose-500 text-white'
                    : 'bg-white text-zinc-900 border border-zinc-200'
                }`}
              >
                {dreamLifeState.holdingHands ? (
                  <Heart className="w-3.5 h-3.5 fill-current" />
                ) : (
                  <Hand className="w-3.5 h-3.5" />
                )}
                <span>{dreamLifeState.holdingHands ? '牵手散步中' : '牵他的手'}</span>
              </button>
              <button
                type="button"
                disabled={isTalking}
                onClick={() => triggerTomodachiDialogue('今天在这座小岛上感觉怎么样？', 'happy')}
                className="px-3 py-1.5 rounded-2xl bg-zinc-900 text-white text-[11.5px] font-bold shadow-md inline-flex items-center gap-1"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>听他说话</span>
              </button>
            </div>
          </>
        )}

        {/* Dual-Character 3D Sculpting Drawer (Lower half only so upper 3D viewport stays live & rotatable!) */}
        {showCustomDrawer && (
          <div className="absolute inset-x-0 bottom-0 h-[53%] z-20 bg-white border-t border-zinc-200 rounded-t-[24px] shadow-[0_-10px_28px_rgba(0,0,0,0.14)] flex flex-col">
            {/* Drawer Header & Character Switcher */}
            <div className="px-3.5 pt-2.5 pb-2 border-b border-zinc-100 flex items-center justify-between gap-2 shrink-0">
              <div className="inline-flex rounded-xl bg-zinc-100 p-0.5">
                <button
                  type="button"
                  onClick={() => setEditTarget('load')}
                  className={`px-2.5 py-1 rounded-[10px] text-[11px] font-extrabold transition-colors ${
                    editTarget === 'load' ? 'bg-zinc-900 text-white' : 'text-zinc-600'
                  }`}
                >
                  捏 Load (他)
                </button>
                <button
                  type="button"
                  onClick={() => setEditTarget('user')}
                  className={`px-2.5 py-1 rounded-[10px] text-[11px] font-extrabold transition-colors ${
                    editTarget === 'user' ? 'bg-zinc-900 text-white' : 'text-zinc-600'
                  }`}
                >
                  捏自己
                </button>
              </div>
              <div className="flex items-center gap-1.5">
                {editTarget === 'load' && (
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateDreamLifeState((prev) => ({
                        ...prev,
                        loadLook: { ...DEFAULT_LOAD_LOOK },
                      }))
                    }
                    className="px-2 py-1 rounded-full bg-zinc-100 text-zinc-700 text-[10px] font-bold"
                  >
                    还原默认
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setShowCustomDrawer(false)}
                  className="px-3 py-1 rounded-full bg-zinc-900 text-white text-[11px] font-bold"
                >
                  完成
                </button>
              </div>
            </div>

            {/* Scrollable 3D Sculpt Controls */}
            <div className="flex-1 overflow-y-auto px-3.5 py-2.5 space-y-3 phone-scroll">
              {editTarget === 'user' && (
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateDreamLifeState((prev) => ({ ...prev, userAvatarMode: 'custom' }))
                    }
                    className={`py-1.5 rounded-xl text-[11px] font-bold border ${
                      dreamLifeState.userAvatarMode === 'custom'
                        ? 'bg-zinc-900 text-white border-zinc-900'
                        : 'bg-zinc-50 text-zinc-600 border-zinc-200'
                    }`}
                  >
                    3D 自由捏脸
                  </button>
                  <button
                    type="button"
                    onClick={() => photoInputRef.current?.click()}
                    className={`py-1.5 rounded-xl text-[11px] font-bold border inline-flex items-center justify-center gap-1 ${
                      dreamLifeState.userAvatarMode === 'photo'
                        ? 'bg-zinc-900 text-white border-zinc-900'
                        : 'bg-zinc-50 text-zinc-600 border-zinc-200'
                    }`}
                  >
                    <Upload className="w-3 h-3" />
                    <span>上传全身照立绘</span>
                  </button>
                  <input
                    ref={photoInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handlePhotoUpload}
                  />
                </div>
              )}

              {editTarget === 'user' && dreamLifeState.userAvatarMode === 'photo' ? (
                <div className="rounded-2xl bg-zinc-50 border border-zinc-200 p-3 flex items-center justify-between gap-3">
                  <div className="text-[11px] text-zinc-600 font-medium">
                    {dreamLifeState.photoUrl
                      ? '已为你生成 3D 亚克力全身立牌，可在小岛中散步旋转。'
                      : '上传一张全身照立绘，放进 3D 海岛和 Load 一起逛街。'}
                  </div>
                  <button
                    type="button"
                    onClick={() => photoInputRef.current?.click()}
                    className="px-3 py-1.5 rounded-xl bg-zinc-900 text-white text-[11px] font-bold shrink-0"
                  >
                    {dreamLifeState.photoUrl ? '更换照片' : '选择照片'}
                  </button>
                </div>
              ) : (
                <>
                  {/* Hair Style + Hair Color */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-zinc-500">发型 & 发色</span>
                      <div className="flex items-center gap-1.5">
                        {HAIR_COLORS.map((hc) => (
                          <button
                            key={hc}
                            type="button"
                            onClick={() => updateCurrentLook({ hairColor: hc })}
                            style={{ backgroundColor: hc }}
                            className={`w-4 h-4 rounded-full border ${
                              activeLook.hairColor === hc
                                ? 'ring-2 ring-zinc-900 ring-offset-1 border-white'
                                : 'border-zinc-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {HAIR_STYLES.map((h) => (
                        <button
                          key={h.id}
                          type="button"
                          onClick={() => updateCurrentLook({ hairStyle: h.id })}
                          className={`py-1 rounded-lg text-[10.5px] font-bold border ${
                            activeLook.hairStyle === h.id
                              ? 'bg-zinc-900 text-white border-zinc-900'
                              : 'bg-zinc-50 text-zinc-700 border-zinc-200'
                          }`}
                        >
                          {h.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Eye Style + Eye Color */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-zinc-500">眼型 & 瞳色</span>
                      <div className="flex items-center gap-1.5">
                        {EYE_COLORS.map((ec) => (
                          <button
                            key={ec}
                            type="button"
                            onClick={() => updateCurrentLook({ eyeColor: ec })}
                            style={{ backgroundColor: ec }}
                            className={`w-4 h-4 rounded-full border ${
                              activeLook.eyeColor === ec
                                ? 'ring-2 ring-zinc-900 ring-offset-1 border-white'
                                : 'border-zinc-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {EYE_STYLES.map((ey) => (
                        <button
                          key={ey.id}
                          type="button"
                          onClick={() => updateCurrentLook({ eyeStyle: ey.id })}
                          className={`py-1 rounded-lg text-[10.5px] font-bold border ${
                            activeLook.eyeStyle === ey.id
                              ? 'bg-zinc-900 text-white border-zinc-900'
                              : 'bg-zinc-50 text-zinc-700 border-zinc-200'
                          }`}
                        >
                          {ey.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Face Shape & Skin Tone */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-zinc-500">脸型 & 肤色</span>
                      <div className="flex items-center gap-1.5">
                        {SKIN_TONES.map((sk) => (
                          <button
                            key={sk}
                            type="button"
                            onClick={() => updateCurrentLook({ skinTone: sk })}
                            style={{ backgroundColor: sk }}
                            className={`w-4 h-4 rounded-full border ${
                              activeLook.skinTone === sk
                                ? 'ring-2 ring-zinc-900 ring-offset-1 border-white'
                                : 'border-zinc-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {FACE_SHAPES.map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => updateCurrentLook({ faceShape: f.id })}
                          className={`py-1 rounded-lg text-[10.5px] font-bold border ${
                            activeLook.faceShape === f.id
                              ? 'bg-zinc-900 text-white border-zinc-900'
                              : 'bg-zinc-50 text-zinc-700 border-zinc-200'
                          }`}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Outfit Style + Color */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-zinc-500">穿搭 & 配色</span>
                      <div className="flex items-center gap-1.5">
                        {OUTFIT_COLORS.map((oc) => (
                          <button
                            key={oc}
                            type="button"
                            onClick={() => updateCurrentLook({ outfitColor: oc })}
                            style={{ backgroundColor: oc }}
                            className={`w-4 h-4 rounded-full border ${
                              activeLook.outfitColor === oc
                                ? 'ring-2 ring-zinc-900 ring-offset-1 border-white'
                                : 'border-zinc-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {OUTFIT_STYLES.map((o) => (
                        <button
                          key={o.id}
                          type="button"
                          onClick={() => updateCurrentLook({ outfitStyle: o.id })}
                          className={`py-1 rounded-lg text-[10.5px] font-bold border ${
                            activeLook.outfitStyle === o.id
                              ? 'bg-zinc-900 text-white border-zinc-900'
                              : 'bg-zinc-50 text-zinc-700 border-zinc-200'
                          }`}
                        >
                          {o.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Accessories + Height Scale */}
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-bold text-zinc-500">配饰</span>
                    <div className="grid grid-cols-3 gap-1.5">
                      {ACCESSORIES.map((acc) => (
                        <button
                          key={acc.id}
                          type="button"
                          onClick={() => updateCurrentLook({ accessory: acc.id })}
                          className={`py-1 rounded-lg text-[10.5px] font-bold border ${
                            activeLook.accessory === acc.id
                              ? 'bg-zinc-900 text-white border-zinc-900'
                              : 'bg-zinc-50 text-zinc-700 border-zinc-200'
                          }`}
                        >
                          {acc.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-1">
                    <span className="text-[11px] font-bold text-zinc-500 shrink-0">
                      身高比例 ({Math.round((activeLook.heightScale || 1) * 100)}%)
                    </span>
                    <input
                      type="range"
                      min={0.88}
                      max={1.12}
                      step={0.01}
                      value={activeLook.heightScale || 1}
                      onChange={(e) => updateCurrentLook({ heightScale: Number(e.target.value) })}
                      className="flex-1 accent-zinc-900"
                    />
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Dialogue Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const t = chatInput.trim();
          if (!t) return;
          setChatInput('');
          void triggerTomodachiDialogue(t, 'smile');
        }}
        className="p-2.5 bg-white border-t border-zinc-200 flex items-center gap-2 shrink-0 z-20"
      >
        <input
          type="text"
          value={chatInput}
          onChange={(e) => setChatInput(e.target.value)}
          placeholder="在 3D 小岛里跟 Load 说句话…"
          className="flex-1 h-9 px-3 rounded-xl bg-zinc-100 border border-zinc-200 text-xs text-zinc-900 focus:outline-none focus:border-zinc-400"
        />
        <button
          type="submit"
          disabled={!chatInput.trim() || isTalking}
          className="w-9 h-9 rounded-xl bg-zinc-900 disabled:opacity-40 text-white flex items-center justify-center shrink-0"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
};
