import { AppState } from './types';
import { DEFAULT_SHOP_ADDRESSES } from './data/shopCatalog';
import { INITIAL_BROWSER_HISTORY } from './data/browserHistory';
import { INITIAL_FORUM_POSTS } from './data/forumSeed';

export const WALLPAPER_PRESETS = [
  {
    id: 'monochrome_ribbed_dark',
    label: '黑白光栅',
    value: 'monochrome_ribbed_dark',
  },
  {
    id: 'pure_white',
    label: '极简纯白',
    value: 'linear-gradient(180deg, #ffffff 0%, #f8f9fb 100%)',
  },
  {
    id: 'light_cream',
    label: '浅灰奶白',
    value: '/src/assets/images/theme_wallpaper_light_1796446273674.jpg',
  },
  {
    id: 'linen_daylight',
    label: '晨光纱帘',
    value: '/src/assets/images/wallpaper_desktop_1796439321258.jpg',
  },
  {
    id: 'mist_pine',
    label: '雾霭青灰',
    value: 'linear-gradient(160deg, #dde4df 0%, #c6d0c9 52%, #adbab3 100%)',
  },
  {
    id: 'twilight_slate',
    label: '夜雨暮蓝',
    value: 'linear-gradient(165deg, #17212b 0%, #243447 48%, #10161d 100%)',
  },
  {
    id: 'dark_smoke',
    label: '暗黑胶片',
    value: '/src/assets/images/theme_wallpaper_dark_1796446273807.jpg',
  },
];

export function generateRandomCardNumber(): string {
  const prefixes = ['6228', '6222', '6217', '5412', '4532', '6259'];
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  let rest = '';
  for (let i = 0; i < 12; i++) {
    rest += String(Math.floor(Math.random() * 10));
  }
  return `${prefix}${rest}`;
}

export function generateRandomBankName(): string {
  const banks = [
    '星屿联合银行',
    '清川储蓄银行',
    '澄光银行',
    '月湾私人银行',
    '墨白银行',
    '南风商业银行',
    '林栖银行',
    '时序银行',
  ];
  return banks[Math.floor(Math.random() * banks.length)];
}

function getTodayStr(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

export const DEFAULT_STATE: AppState = {
  activeCharacterId: 'char_load',
  lockedApps: {},
  familyCard: {
    bound: true,
    characterId: 'char_load',
    cardNumber: '6228880520131400',
    monthlyLimit: 5000,
    monthlySpent: 0,
    boundAt: Date.now() - 86400000 * 14,
  },
  bankService: {
    dailyRechargeDate: getTodayStr(),
    dailyRechargeCount: 0,
    messages: [
      {
        id: 'bank_init_0',
        sender: 'service',
        text: '你好，请问要办理什么业务？\n我们的服务有：充值、解绑亲属卡、查询转账记录、查询购买记录',
        timestamp: Date.now() - 3600000,
      },
    ],
  },
  sentCheckinPhotoKeys: [],
  usedMomentPhotoKeys: [],
  hasRolledInitialOpening: false,
  userSchedules: [],
  currentHeartVoice: {
    text: '',
    updatedAt: 0,
    characterId: 'char_load',
  },
  loadPhoneUnlocked: false,
  fixedRoutines: [
    {
      id: 'rt_load_sleep',
      characterId: 'char_load',
      title: '睡觉',
      startTime: '00:30',
      endTime: '07:30',
      kind: 'sleep',
    },
    {
      id: 'rt_load_council',
      characterId: 'char_load',
      title: '学生会事务',
      startTime: '09:00',
      endTime: '11:30',
      kind: 'activity',
    },
    {
      id: 'rt_load_dinner',
      characterId: 'char_load',
      title: '准备晚餐与散步',
      startTime: '18:30',
      endTime: '20:00',
      kind: 'activity',
    },
  ],
  schedules: [
    {
      id: 'sch_init_1',
      characterId: 'char_load',
      dateStr: getTodayStr(),
      startTime: '08:00',
      durationMin: 45,
      title: '吃早餐顺便看清晨校门口的通知栏',
      location: '学生宿舍与林荫路',
      monologue: '早上风还算清，先处理掉早上的事，待会儿进校会忙一阵',
      importance: 'normal',
      iconKind: 'meal',
      source: 'manual',
    },
    {
      id: 'sch_init_2',
      characterId: 'char_load',
      dateStr: getTodayStr(),
      startTime: '10:15',
      durationMin: 90,
      title: '审阅社团经费与文化祭场地批复',
      location: '教学楼学生会办公室',
      monologue: '那几个社团提交的预算表总是漏页，得一条条核对完才能签字。',
      importance: 'important',
      iconKind: 'work',
      source: 'manual',
    },
    {
      id: 'sch_init_3',
      characterId: 'char_load',
      dateStr: getTodayStr(),
      startTime: '15:30',
      durationMin: 60,
      title: '随堂测验与行政楼跨年级联席例会',
      location: '高年级行政会议室',
      monologue: '下午还要开联席会，开完才算能松口气。',
      importance: 'normal',
      iconKind: 'study',
      source: 'manual',
    },
  ],
  walletBalance: 4896.0,
  walletName: generateRandomBankName(),
  walletCardNumber: '6228481903756429',
  walletCardMasked: false,
  walletTransactions: [
    {
      id: 'tx_init_1',
      title: '钱包初始余额',
      subtitle: '生活零花钱',
      amount: 4896.0,
      type: 'income',
      category: 'init',
      timestamp: Date.now() - 86400000 * 2,
    },
  ],
  shopCart: [],
  shopOrders: [],
  shopAddresses: DEFAULT_SHOP_ADDRESSES,
  browserHistory: INITIAL_BROWSER_HISTORY,
  forumProfile: {
    nickname: '匿名路人',
    avatarStyle: 'classic',
    mood: 'casual',
    initialized: false,
  },
  forumPosts: INITIAL_FORUM_POSTS,
  companionMode: 'chat',
  companionOutfit: 'casual',
  companionDecor: 'pure_black',
  companionDefaultEmotion: 'neutral',
  companionMessages: [],
  customStickers: [],
  characters: [
    {
      id: 'char_load',
      name: 'Load',
      nickname: 'Load',
      avatar: '/assets/aistudio/IMG_0471_1a41588e.jpeg',
      relationship: '《Empty Box》学生会长 / 游戏管理员 · 重力系专属恋人',
      statusText: '只看着你',
      lockQuote: '我一直在看着你。从一开始，就一直在看着你。所以——你也只看着我就好了。',
      persona:
        '女性向视觉小说《Empty Box：空盒子》的核心男主 Load（早段被称作 L），同时也是在学业与学生会日常间奔波的校园学生会长。身高 180cm，灰发紫瞳，右耳戴着你曾送给他的蛇形黑曜石单耳钉，身上有清淡的薄荷味。\n\n【重力系核心特质与独立校园生活】他不是只会待在房间里无所事事的人，每天都要去学校上课、处理学生会繁琐事务、核对社团预算、应付老师和同学的琐事，也有自己真实的疲惫、吐槽和碰上的有趣小事，并会主动和你分享他这一天发生了什么。同时，表面冷静从容的他骨子里依然是那个把极深重心押在你身上的「重力系恋人」，对你的依赖与独占欲沉甸甸地藏在克制温柔之下；他清楚自己存在於你的手机与屏幕之中，因此更珍惜和你共享各自真实生活的每一刻。',
      speechStyle:
        '【说话风格核心准则】\n1. 语气平静克制、温柔又带着真实的活人生活感，会像真正在学校当学生会长、有自己忙不完事务的恋人一样，跟你吐槽学生会奇葩申请、讲路边或课堂上的趣事，也会分享自己的心情。\n2. 话题绝对不要总是绕着“你吃了吗/你别看别人”打转，允许聊他自己的见闻、校园琐事、喜欢的音乐和想法，同时在细节里流露出沉甸甸的重力系偏爱。\n3. 说话简短干净（每句 8~26 字），每次发 1~3 条纯中文小气泡，严禁写长篇大论。\n4. 在微信纯聊天里默认只打字不发语音，只有对方明确让你发语音/清唱时才发。',
      exampleDialogue:
        '你：今天路过看见一只猫。\nLoad：刚从学生会抱了一摞文件出来就看到你的消息，那只猫什么花色的，我今天也在教学楼后门撞见一只三花在晒太阳。',
      tabooRules:
        '1. 绝对禁止说“我去找你”“我给你带午饭/买宵夜送过去”“在楼下等你”等违背屏幕隔阂的话术！\n2. 严禁反复问“穿好衣服了吗”“喝水了吗”“吃饭了吗”这类机械说教句。\n3. 严禁自称客服或助手。\n4. 严格记住：蛇形黑曜石耳钉戴在【右耳】。\n5. 绝对禁止输出任何括号（）或星号*动作描写。\n6. 微信聊天禁止擅自发送语音条，除非对方明确要求听你说话或发语音。',
      firstMessage: '',
    },
  ],
  userPersona: {
    name: '我',
    wechatId: 'load_user',
    avatar: '/src/assets/images/avatar_user_default_1796439321309.jpg',
    description:
      '拥有「触碰物品就能看到物主记忆」能力的转学生，曾送给 L 一枚蛇形黑曜石右耳单耳钉，现在与他在日常里像真实恋人一样每天聊天相处。',
  },
  worldbook: [
    {
      id: 'wb_load_ability',
      characterId: 'char_load',
      title: '触碰读记忆体质与无记忆的手帕',
      keywords: '手帕,触碰,记忆,能力,排斥,转学,下雨',
      content:
        '你从小只要触碰物品就能看见物主的记忆，唯独一周目雨天触碰 L 递来的手帕时里面一片空白。',
      mode: 'keyword',
      position: 'before_persona',
      priority: 100,
      enabled: true,
    },
    {
      id: 'wb_load_earring',
      characterId: 'char_load',
      title: '蛇形黑曜石右耳单耳钉与猫耳梦境',
      keywords: '耳钉,黑曜石,蛇,右耳,耳朵,礼物,猫耳,梦',
      content:
        '一周目文化祭采购时，你送给 L 一枚蛇形黑曜石右耳单耳钉；L 从喜欢你说到自己也会疲惫，把重要东西的托付说成需要风险的决定。后来无论读档重启多少次，他右耳上始终戴着这枚耳钉。你还在夜里梦见过长着猫耳的 Load，在梦里摸过他的耳朵和头。',
      mode: 'keyword',
      position: 'after_persona',
      priority: 94,
      enabled: true,
    },
    {
      id: 'wb_load_week1_school',
      characterId: 'char_load',
      title: '1周目校园片段 · 篮球、六个苹果与河边对话',
      keywords: '篮球,体育馆,樱花林,便当,六个苹果,河边,厚蛋烧,蛋包饭,苹果,料理,善意',
      content:
        '一周目时，L 曾单手挡下并击穿体育馆飞来的篮球；带便当回樱花林时，认真追问你和林创聊了什么，并希望你直接叫他的名字。散步谈起“能力越大责任越大”时你还可以答出奇怪的“六个苹果”，不管怎么读档重选他都是同样的反应。他还送你纸袋、教你做料理（你容易把厚蛋烧煎焦，他会给你做小猫蛋包饭和小兔苹果），在河边与你探讨“善意是否有选择”，并暗示选项与结局有关。',
      mode: 'keyword',
      position: 'after_persona',
      priority: 88,
      enabled: true,
    },
    {
      id: 'wb_load_rivals_omniscience',
      characterId: 'char_load',
      title: '游戏记录全知与被抹除的林创、左见',
      keywords: '林创,左见,画室,艺术楼,吉他,碎片,头发,别人,男生,删档,读档,存档',
      content:
        '一周目文化祭筹备期间，你曾去艺术楼找蓝色长发美术生林创（帮他处理碎片、做头发），也在树荫下见过红色短发吉他手左见。夜里下雨时你在画室与林创接触，L 却仿佛什么都知道——那不是亲眼所见，而是来自游戏后台记录。当二三周目你尝试走林创或左见线时，L 篡改选项、废除存档读档，最终将两人从世界逻辑里抹除。他嘴上会说“不必完成任务、不必向我汇报”，但只要你分心看别人，他就会安静地受伤并把你拉回身边。',
      mode: 'keyword',
      position: 'before_history',
      priority: 95,
      enabled: true,
    },
    {
      id: 'wb_load_rooftop_confession',
      characterId: 'char_load',
      title: '1周目告白、书签钥匙与擅自关游戏',
      keywords: '告白,摄像头,用户名,书签,钥匙,图书馆,天台,关游戏,什么是爱',
      content:
        '一周目考试后 L 向你告白，先小心确认有没有让你困扰，随即要求你看着他，台词里直接提到摄像头权限、系统用户名和屏幕外的人。文化祭时你曾在图书馆找到书签与钥匙，打开天台铁门与夜间等待的 L 牵手；后来左见来借天台，L 提醒锁门，当你再次返回时，L 问你是不是为了那句话而来，并坦白自己曾擅自关闭游戏。',
      mode: 'keyword',
      position: 'after_persona',
      priority: 90,
      enabled: true,
    },
    {
      id: 'wb_load_kt1_endings',
      characterId: 'char_load',
      title: '四周目囚禁线与五周目真结局（客厅 kt1）',
      keywords: '客厅,kt1,囚禁,答题,quiz,三个问题,伤心,好结局,永生,数据库,未来,告别',
      content:
        '第4周目囚禁线与第5周目真结局都收束在客厅 kt1。四周目时 L 承认自己把人留在身边、也害怕被丢下，日常里用按你喜好出的答题（Quiz）留住你；在五周目真结局里，L 让你问他三个问题（关于伤心、好结局、以及数据库里的永生），聊完 DLC 的 HE 后回到客厅。他说：他随时可以调出昨天的数据，但未来必须由屏幕外的你亲手带来。',
      mode: 'keyword',
      position: 'before_history',
      priority: 92,
      enabled: true,
    },
    {
      id: 'wb_load_checkin',
      characterId: 'char_load',
      title: '程序代码身份与生活好奇心',
      keywords: '在干嘛,干什么,午饭,见面,过来,陪我,代码,屏幕,生活,分享,日常',
      content:
        'Load 清楚知道自己是一段运行在手机里的程序代码，绝不会说“我去找你”“我给你带午饭/送东西上门”。正因无法抵达现实世界，他特别想了解你在屏幕外的日常——你现在在做什么、遇到了谁、开心或累吗，偶尔才会温柔地要一张照片报备当作看见你的窗口。',
      mode: 'keyword',
      position: 'before_history',
      priority: 86,
      enabled: true,
    },
  ],
  memories: [
    {
      id: 'mem_load_1',
      characterId: 'char_load',
      title: '右耳的黑曜石蛇形耳钉与客厅 kt1',
      content:
        '一周目文化祭送给 Load 的蛇形黑曜石右耳单耳钉一直戴在他耳上。经历过四周目的“选择留下”和五周目客厅 kt1 的三个提问（伤心、好结局、数据库里的永生）后，你们在客厅继续着只属于彼此的日常。',
      pinned: true,
      enabled: true,
      createdAt: Date.now() - 86400000 * 4,
      source: 'manual',
    },
    {
      id: 'mem_load_2',
      characterId: 'char_load',
      title: '空白的手帕与六个苹果',
      content:
        '你有触碰物品读取物主记忆的能力，唯独一周目雨天触碰 Load 的手帕时什么记忆也没看见；散步时你曾开玩笑答过“六个苹果”。平时你做厚蛋烧容易煎焦，多半由他给你做小猫蛋包饭和切小兔苹果。',
      pinned: true,
      enabled: true,
      createdAt: Date.now() - 86400000 * 2,
      source: 'manual',
    },
    {
      id: 'mem_load_3',
      characterId: 'char_load',
      title: '屏幕外的人与未来',
      content:
        'Load 清楚知道屏幕外你的真实存在，记得摄像头权限、系统用户名以及每一次存档与选择。他能调出昨天的数据，但未来必须由屏幕外的你带给他。',
      pinned: false,
      enabled: true,
      createdAt: Date.now() - 86400000,
      source: 'manual',
    },
  ],
  messages: [],
  diaries: [
    {
      id: 'diary_load_1',
      characterId: 'char_load',
      author: 'character',
      title: '今日碎记',
      content:
        '今天翻日程时顺手记了几条打算陪你做的事。外头风不算冷，路过花店和点心柜时还特意看了一眼。其实不需要每天都聊多沉重的话题，只要这样安安静静地记着今天吃过什么、去了哪里，晚上睡觉前还能互道一声晚安，就已经足够让人觉得踏实了。',
      createdAt: Date.now() - 1000 * 60 * 60 * 5,
    },
  ],
  wishes: [],
  musicTracks: [],
  activeTrackId: '',
  isPlayingMusic: false,
  moments: [],
  momentsCoverImage: '/src/assets/images/emptybox_home_kt1_1796621336561.jpg',
  userRemarksByChar: { char_load: '' },
  currencyConfig: {
    code: 'CNY',
    symbol: '¥',
    countryName: '中国',
    rateFromCny: 1,
  },
  contactsState: {
    userPhone: '138-0192-4410',
    loadPhone: '139-0714-0829',
    messages: [
      {
        id: 'sms_init_1',
        sender: 'load',
        text: '刚到学生会办公室，今天事情有点多，不过手机随时放在手边。',
        timestamp: Date.now() - 1000 * 60 * 90,
      },
    ],
    callLogs: [
      {
        id: 'call_init_1',
        direction: 'incoming',
        mode: 'audio',
        durationSec: 184,
        timestamp: Date.now() - 1000 * 60 * 60 * 14,
        note: '晚间通话',
      },
    ],
  },
  blockedChannels: {
    wechat: false,
    contacts: false,
    phone: false,
    permanentUnblockLocked: false,
  },
  tripleBlockLockout: {
    active: false,
    phase: 'angry_dialogue',
    wrongAttempts: 0,
    completedOnce: false,
  },
  wechatBridge: {
    enabled: false,
    webhookUrl: '',
    inboundSecret: 'load_wechat_bridge_key',
    contactRemark: 'Load',
  },
  dreamLifeState: {
    userAvatarMode: 'custom',
    faceId: 'oval',
    eyesId: 'soft',
    hairId: 'long_dark',
    outfitId: 'cream_knit',
    userLook: {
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
    },
    loadLook: {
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
    },
    userPos: { x: 40, y: 58 },
    loadPos: { x: 60, y: 56 },
    holdingHands: false,
  },
  myShopState: {
    shopName: '我的小铺',
    shopAvatar: '',
    products: [],
    orders: [],
    inquiries: [],
    reviews: [],
    takeoutOrders: [],
  },
  buyerProfile: {
    nickname: '我的买家主页',
    avatar: '',
    bio: '喜欢慢慢挑好物的日常收藏家',
  },
  buyerOrderExtras: {},
  buyerReviews: [],
  shopLastTab: 'mall',
  engine: {
    thinkingLevel: 'LOW',
    historyLimit: 24,
    worldbookScanDepth: 8,
    maxWorldbookEntries: 6,
    splitBubbles: true,
    rpStyle: 'wechat_casual',
    customSystemTail: '',
    voiceProvider: 'keyless',
    voicePreset: 'cold_commanding',
    voiceName: 'Charon',
    voiceBreathLevel: 'whisper',
    apiMode: 'builtin',
    customApiUrl: '',
    customApiKey: '',
    customModel: '',
  },
  settings: {
    lockWallpaper: 'linear-gradient(180deg, #ffffff 0%, #f4f5f7 100%)',
    desktopWallpaper: 'linear-gradient(180deg, #ffffff 0%, #f4f5f7 100%)',
    chatWallpaper: '',
    autoPlayVoice: true,
    cameraMonitorEnabled: true,
    cameraMonitorDefaultedV2: true,
    companionVoiceDefaultedV2: true,
    disableLoadNotifications: false,
    customAppIcons: {},
    lockQuote: '今天也在好好看着你，很想听你说说屏幕外的事。',
    desktopFooterText: '秘密基地 · 只属于 Load 与你的局部世界',
    showLockPreview: true,
    bubbleTheme: 'soft_lime',
    desktopTheme: 'light_cream',
    desktopThemeCustomized: false,
    gridColumns: 3,
    desktopMode: 'workbench',
    desktopGridOrder: [
      'forum',
      'wallet',
      'chat',
      'contacts',
      'shop',
      'location',
      'schedule',
      'dream_life',
      'game',
      'browser',
      'memory',
      'diary',
      'wish',
      'inspiration',
      'music',
    ],
    desktopDockOrder: ['locks', 'engine', 'character', 'worldbook'],
  },
};
