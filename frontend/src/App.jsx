import { useEffect, useMemo, useState } from 'react';
import { generateChapter, generateIdea, generateOutline } from './services/api';

const initialIdeaForm = {
  prompt: '一个被流放的天才修复师，意外发现古代星舰残骸仍在发出求救信号',
  genre: '科幻冒险',
  targetWords: 120000,
  audience: '18-35岁网文读者',
  tone: '高燃、悬疑、带成长线'
};

const initialOutlineForm = {
  title: '星海修复师',
  premise: '主角因一段残缺信号卷入失落文明与星际财团的对抗',
  protagonist: '被流放到边境星港的年轻修复师',
  worldSetting: '资源垄断的边境星域与被掩埋的古代跃迁文明',
  theme: '身份重建、信任与选择',
  targetChapterCount: 8
};

const initialChapterForm = {
  projectTitle: '星海修复师',
  chapterIndex: 1,
  previousSummary: '主角在废弃船坞接收到古怪求救信号，并发现自己手中的工具能与残骸共鸣',
  chapterGoal: '让主角决定登上失落星舰并触发第一波危机',
  tensionPoint: '财团巡逻队提前赶到，封锁撤离路线',
  writingStyle: '节奏快，画面感强，偏男频网文'
};

const genreOptions = [
  '都市异能',
  '都市生活',
  '现代言情',
  '古代言情',
  '豪门总裁',
  '青春校园',
  '东方玄幻',
  '西幻冒险',
  '仙侠修真',
  '武侠江湖',
  '历史架空',
  '宫斗宅斗',
  '悬疑推理',
  '惊悚恐怖',
  '科幻冒险',
  '赛博朋克',
  '末世生存',
  '无限流',
  '游戏竞技',
  '直播文',
  '职场成长',
  '经营种田',
  '星际机甲',
  '双男主',
  '双女主'
];

const defaultToneOptions = [
  '热血',
  '悬疑',
  '成长',
  '群像',
  '轻松',
  '搞笑',
  '治愈',
  '甜宠',
  '虐恋',
  '高燃',
  '黑暗',
  '克制',
  '史诗感',
  '强节奏',
  '慢热',
  '现实向',
  '宿命感',
  '反转',
  '权谋',
  '爽文',
  '群像史诗',
  '日常',
  '电影感',
  '文艺'
];

function splitToneValue(value) {
  return value
    .split(/[、，,]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function splitGenreValue(value) {
  return value
    .split(/[、，,]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

const featureCards = [
  { key: 'idea', icon: '💡', title: '激发灵感', desc: '根据你的主题生成多个创意方向' },
  { key: 'outline', icon: '📄', title: '生成大纲', desc: '一键生成完整故事大纲与章节结构' },
  { key: 'chapter', icon: '🪶', title: '章节创作', desc: '生成章节内容，丰富你的故事' },
  { key: 'polish', icon: '✨', title: '润色优化', desc: 'AI 帮你润色文笔，提升作品质量' }
];

const sideMenus = [
  { key: 'workspace', icon: '✦', label: '创作空间' },
  { key: 'works', icon: '⌂', label: '我的作品' },
  { key: 'library', icon: '✧', label: '创作灵感库' }
];

const workspaceTabs = [
  { key: 'idea', label: '1. 灵感' },
  { key: 'outline', label: '2. 大纲' },
  { key: 'chapter', label: '3. 章节' }
];

const TRENDING_POOL = [
  { title: '末世重生：我在废墟中崛起', tags: '末世 · 重生 · 科幻', heat: '12.4k' },
  { title: '魔法学院的隐藏天才', tags: '魔法 · 校园 · 成长', heat: '8.7k' },
  { title: '我在古代开医馆', tags: '穿越 · 古代 · 经营', heat: '6.1k' },
  { title: '赛博朋克：超脑觉醒', tags: '科幻 · 赛博朋克 · 战斗', heat: '5.3k' },
  { title: '无限流：诡异降临', tags: '无限流 · 悬疑 · 恐怖', heat: '4.9k' },
  { title: '重回1998：大亨崛起', tags: '重生 · 都市 · 商业', heat: '7.2k' },
  { title: '剑仙在都市：灵气复苏', tags: '玄幻 · 都市 · 剑道', heat: '9.5k' },
  { title: '星际领主：从荒星开始', tags: '星际 · 基建 · 领主', heat: '3.8k' },
  { title: '锦绣良缘：农门医妃', tags: '穿越 · 言言 · 种田', heat: '5.6k' },
  { title: '全球求生：我有避难所', tags: '生存 · 末世 · 建设', heat: '8.1k' }
];

const INSPIRATION_LIBRARY_DATA = [
  {
    category: '角色设定',
    items: [
      { title: '失忆的赏金猎人', desc: '手腕上刻着奇怪的编号，对旧时代技术有着惊人的直觉。' },
      { title: '落魄的贵族法师', desc: '家族被抄家，只能在贫民窟靠变戏法维持生计。' },
      { title: '觉醒的仿生人', desc: '原本是家政机器人，却在一次故障后产生了对自由的向往。' }
    ]
  },
  {
    category: '世界观梗概',
    items: [
      { title: '浮空岛时代', desc: '地面被毒雾覆盖，人类文明只能在数万米高空的浮岛上延续。' },
      { title: '赛博修仙', desc: '当科技发展到极致，芯片即法宝，灵气即算力。' },
      { title: '蒸汽朋克边境', desc: '在无尽的荒原上，巨大的履带式城市不断寻找着水源。' }
    ]
  },
  {
    category: '核心冲突',
    items: [
      { title: '身份错位', desc: '主角发现自己其实是宿敌的亲生后代。' },
      { title: '资源争夺', desc: '最后一块未受污染的水源引发了三个帝国的混战。' },
      { title: '时间悖论', desc: '为了拯救未来，主角不得不杀死过去的自己。' }
    ]
  }
];

const creationTips = [
  '输入越具体，生成的内容越贴合你的需求',
  '尝试不同题材组合，激发更多灵感',
  '生成后可在大纲和章节中继续完善'
];

const WORKS_STORAGE_KEY = 'novel-studio-saved-works';
const THEME_STORAGE_KEY = 'novel-studio-theme';
const UI_SETTINGS_STORAGE_KEY = 'novel-studio-ui-settings';

const initialProjectState = {
  idea: null,
  outline: null,
  chapters: [],
  selectedBlueprintIndex: null
};

const defaultUiSettings = {
  showTrending: true,
  showTips: true,
  reduceMotion: false
};

function readStorageValue(key, fallback) {
  if (typeof window === 'undefined') {
    return fallback;
  }

  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (err) {
    console.error(err);
    return fallback;
  }
}

function readThemeValue() {
  if (typeof window === 'undefined') {
    return 'light';
  }

  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) || 'light';
  } catch (err) {
    console.error(err);
    return 'light';
  }
}

function App() {
  const [activeTab, setActiveTab] = useState('workspace');
  const [workspaceTab, setWorkspaceTab] = useState('idea');
  const [ideaForm, setIdeaForm] = useState(initialIdeaForm);
  const [outlineForm, setOutlineForm] = useState(initialOutlineForm);
  const [chapterForm, setChapterForm] = useState(initialChapterForm);
  const [ideaResult, setIdeaResult] = useState(null);
  const [outlineResult, setOutlineResult] = useState(null);
  const [chapterResult, setChapterResult] = useState(null);
  const [currentProject, setCurrentProject] = useState(initialProjectState);
  const [selectedGenres, setSelectedGenres] = useState(() => splitGenreValue(initialIdeaForm.genre));
  const [customGenreOptions, setCustomGenreOptions] = useState(() =>
    splitGenreValue(initialIdeaForm.genre).filter((item) => !genreOptions.includes(item))
  );
  const [showCustomGenreInput, setShowCustomGenreInput] = useState(false);
  const [customGenreInput, setCustomGenreInput] = useState('');
  const [selectedTones, setSelectedTones] = useState(() => splitToneValue(initialIdeaForm.tone));
  const [customToneOptions, setCustomToneOptions] = useState(() =>
    splitToneValue(initialIdeaForm.tone).filter((item) => !defaultToneOptions.includes(item))
  );
  const [showCustomToneInput, setShowCustomToneInput] = useState(false);
  const [customToneInput, setCustomToneInput] = useState('');
  const [theme, setTheme] = useState(() => readThemeValue());
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [uiSettings, setUiSettings] = useState(() => readStorageValue(UI_SETTINGS_STORAGE_KEY, defaultUiSettings));
  const [currentTrendingTopics, setCurrentTrendingTopics] = useState(() => TRENDING_POOL.slice(0, 4));
  const [loadingKey, setLoadingKey] = useState('');
  const [error, setError] = useState('');
  const [savedWorks, setSavedWorks] = useState([]);

  const currentTitle = useMemo(() => {
    if (activeTab === 'works') {
      return '我的作品';
    }
    if (activeTab === 'library') {
      return '创作灵感库';
    }
    if (workspaceTab === 'outline') {
      return '大纲生成';
    }
    if (workspaceTab === 'chapter') {
      return '章节创作';
    }
    return '灵感生成';
  }, [activeTab, workspaceTab]);

  const currentSubtitle = useMemo(() => {
    if (activeTab === 'works') {
      return '查看并管理你保存的灵感、大纲和章节内容';
    }
    if (activeTab === 'library') {
      return '从丰富的灵感库中寻找下一个伟大的故事原型';
    }
    if (workspaceTab === 'outline') {
      return '输入你的故事设定，让 AI 帮你搭建完整大纲';
    }
    if (workspaceTab === 'chapter') {
      return '输入章节目标与冲突，让 AI 帮你生成正文草稿';
    }
    return '输入你的想法，让 AI 帮你激发更多创意';
  }, [activeTab, workspaceTab]);

  function refreshTrendingTopics() {
    const shuffled = [...TRENDING_POOL].sort(() => 0.5 - Math.random());
    setCurrentTrendingTopics(shuffled.slice(0, 4));
  }

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(WORKS_STORAGE_KEY);
      if (raw) {
        setSavedWorks(JSON.parse(raw));
      }
    } catch (err) {
      console.error(err);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(WORKS_STORAGE_KEY, JSON.stringify(savedWorks));
  }, [savedWorks]);

  useEffect(() => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (err) {
      console.error(err);
    }
  }, [theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(UI_SETTINGS_STORAGE_KEY, JSON.stringify(uiSettings));
    } catch (err) {
      console.error(err);
    }
  }, [uiSettings]);

  useEffect(() => {
    setIdeaForm((prev) => ({ ...prev, genre: selectedGenres.join('、') }));
  }, [selectedGenres]);

  useEffect(() => {
    setIdeaForm((prev) => ({ ...prev, tone: selectedTones.join('、') }));
  }, [selectedTones]);

  async function handleGenerate(type, action, onSuccess) {
    setLoadingKey(type);
    setError('');
    try {
      const data = await action();
      onSuccess(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingKey('');
    }
  }

  function renderList(items) {
    if (!items?.length) {
      return <p className="empty-text">暂无内容</p>;
    }
    return (
      <ul className="bullet-list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }

  const activeBlueprint =
    currentProject.selectedBlueprintIndex !== null
      ? currentProject.outline?.chapterBlueprints?.[currentProject.selectedBlueprintIndex] || ''
      : '';

  function getChapterPreviousSummary(nextChapterIndex) {
    if (nextChapterIndex <= 1) {
      return currentProject.idea?.logline || chapterForm.previousSummary;
    }

    const existingChapter = currentProject.chapters.find((item) => item.chapterIndex === nextChapterIndex - 1);
    if (existingChapter?.synopsis) {
      return existingChapter.synopsis;
    }

    const previousBlueprint = currentProject.outline?.chapterBlueprints?.[nextChapterIndex - 2];
    if (previousBlueprint) {
      return `承接上一章规划：${previousBlueprint}`;
    }

    return chapterForm.previousSummary;
  }

  function prepareChapterFromBlueprint(index) {
    const blueprint = currentProject.outline?.chapterBlueprints?.[index];
    if (!blueprint) {
      return;
    }

    const chapterIndex = index + 1;
    const relatedArc =
      currentProject.outline?.plotArcs?.[Math.min(index, (currentProject.outline?.plotArcs?.length || 1) - 1)] || '';

    setCurrentProject((prev) => ({ ...prev, selectedBlueprintIndex: index }));
    setChapterResult(null);
    setChapterForm((prev) => ({
      ...prev,
      projectTitle: currentProject.idea?.projectTitle || outlineForm.title || prev.projectTitle,
      chapterIndex,
      previousSummary: getChapterPreviousSummary(chapterIndex),
      chapterGoal: blueprint,
      tensionPoint: relatedArc || prev.tensionPoint,
      writingStyle: prev.writingStyle || ideaForm.tone
    }));
    setActiveTab('workspace');
    setWorkspaceTab('chapter');
  }

  function applyIdeaResult(data) {
    setIdeaResult(data);
    setOutlineResult(null);
    setChapterResult(null);
    setCurrentProject({
      idea: data,
      outline: null,
      chapters: [],
      selectedBlueprintIndex: null
    });
    setOutlineForm((prev) => ({
      ...prev,
      title: data.projectTitle,
      premise: data.logline,
      protagonist: data.protagonistProfile,
      worldSetting: data.worldSetting,
      theme: data.coreConflict
    }));
    setChapterForm((prev) => ({
      ...prev,
      projectTitle: data.projectTitle,
      previousSummary: data.logline,
      chapterGoal: data.coreConflict,
      tensionPoint: data.coreConflict,
      writingStyle: ideaForm.tone
    }));
  }

  function fillRandomIdea() {
    const presets = [
      {
        prompt: '一个被逐出宗门的炼器师，在废土都市中靠古法机关术重建秩序',
        genre: '东方玄幻',
        targetWords: 150000,
        audience: '男频成长向读者',
        tone: '热血、成长、群像'
      },
      {
        prompt: '一位失忆女法医能看见死者最后三分钟记忆，却因此卷入连环阴谋',
        genre: '悬疑推理',
        targetWords: 90000,
        audience: '喜欢悬疑反转的年轻读者',
        tone: '悬疑、克制、强节奏'
      },
      {
        prompt: '一个边境小城的普通少女，在巨龙苏醒后成为唯一的翻译者',
        genre: '西幻冒险',
        targetWords: 120000,
        audience: '女性向奇幻读者',
        tone: '成长、群像、史诗感'
      }
    ];
    const next = presets[Math.floor(Math.random() * presets.length)];
    const genres = splitGenreValue(next.genre);
    const tones = splitToneValue(next.tone);
    const customGenres = genres.filter((item) => !genreOptions.includes(item));
    const customTones = tones.filter((item) => !defaultToneOptions.includes(item));

    setIdeaForm(next);
    setSelectedGenres(genres);
    setCustomGenreOptions(customGenres);
    setCustomGenreInput('');
    setShowCustomGenreInput(false);
    setSelectedTones(tones);
    setCustomToneOptions(customTones);
    setCustomToneInput('');
    setShowCustomToneInput(false);
  }

  function fillRandomOutline() {
    const presets = [
      {
        title: '雾港追光者',
        premise: '在一座永夜迷城中，能够看见记忆残影的少年被迫追查一起牵涉旧王朝的失踪案。',
        protagonist: '拥有记忆残影能力的底层情报贩子',
        worldSetting: '蒸汽与秘术并存的港口都市，贵族、帮派与教团三方角力。',
        theme: '真相、身份与救赎',
        targetChapterCount: 10
      },
      {
        title: '诸天茶馆',
        premise: '一间普通茶馆每晚都会接待来自不同世界的客人，店主被卷入跨位面纠纷。',
        protagonist: '表面佛系、实则极度敏锐的年轻店主',
        worldSetting: '现代都市之下隐藏着连接诸天位面的缝隙，规则由古老契约维系。',
        theme: '选择、因果与成长',
        targetChapterCount: 8
      },
      {
        title: '黑塔试炼',
        premise: '世界各地出现黑色高塔，进入者将以记忆和命运为赌注换取力量。',
        protagonist: '背负家族秘密、拒绝认命的女主',
        worldSetting: '近未来都市社会被高塔系统改造，秩序与阶层迅速重组。',
        theme: '反抗、亲情与自我重塑',
        targetChapterCount: 12
      }
    ];
    const next = presets[Math.floor(Math.random() * presets.length)];
    setOutlineForm(next);
    setOutlineResult(null);
    setCurrentProject((prev) => ({
      ...prev,
      outline: null,
      chapters: [],
      selectedBlueprintIndex: null
    }));
  }

  function fillRandomChapter() {
    const presets = [
      {
        projectTitle: '雾港追光者',
        chapterIndex: 3,
        previousSummary: '主角在旧钟楼里找到失踪者留下的录音圆盘，却发现自己也被神秘组织盯上。',
        chapterGoal: '让主角潜入拍卖会获取关键名单，同时第一次暴露自身能力。',
        tensionPoint: '拍卖会现场突然出现另一名拥有相同能力的对手。',
        writingStyle: '悬疑紧张、节奏快、镜头感强'
      },
      {
        projectTitle: '诸天茶馆',
        chapterIndex: 5,
        previousSummary: '茶馆接待了一位来自修真世界的重伤客人，并留下了一张会自行燃烧的契约纸。',
        chapterGoal: '让主角在保护茶馆的同时，与来自异界的追兵正面碰撞。',
        tensionPoint: '主角最信任的常客突然透露自己并非普通人类。',
        writingStyle: '轻奇幻、幽默中带紧张、人物对白鲜活'
      },
      {
        projectTitle: '黑塔试炼',
        chapterIndex: 2,
        previousSummary: '女主首次进入黑塔试炼并勉强存活，回到现实后发现城市规则已经悄然变化。',
        chapterGoal: '让女主确认黑塔奖励的代价，并决定继续深入试炼。',
        tensionPoint: '女主发现自己的亲人也被卷入下一轮高塔选召。',
        writingStyle: '高压、冷峻、强情绪推进'
      }
    ];
    const next = presets[Math.floor(Math.random() * presets.length)];
    setChapterForm(next);
    setChapterResult(null);
    setCurrentProject((prev) => ({ ...prev, selectedBlueprintIndex: null }));
  }

  function toggleTone(option) {
    setSelectedTones((prev) =>
      prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]
    );
  }

  function toggleGenre(option) {
    setSelectedGenres((prev) =>
      prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]
    );
  }

  function addCustomGenre() {
    const nextGenre = customGenreInput.trim();
    if (!nextGenre) {
      return;
    }

    if (!customGenreOptions.includes(nextGenre)) {
      setCustomGenreOptions((prev) => [...prev, nextGenre]);
    }

    setSelectedGenres((prev) => (prev.includes(nextGenre) ? prev : [...prev, nextGenre]));
    setCustomGenreInput('');
    setShowCustomGenreInput(false);
  }

  function removeCustomGenre(option) {
    setCustomGenreOptions((prev) => prev.filter((item) => item !== option));
    setSelectedGenres((prev) => prev.filter((item) => item !== option));
  }

  function addCustomTone() {
    const nextTone = customToneInput.trim();
    if (!nextTone) {
      return;
    }

    if (!customToneOptions.includes(nextTone)) {
      setCustomToneOptions((prev) => [...prev, nextTone]);
    }

    setSelectedTones((prev) => (prev.includes(nextTone) ? prev : [...prev, nextTone]));
    setCustomToneInput('');
    setShowCustomToneInput(false);
  }

  function removeCustomTone(option) {
    setCustomToneOptions((prev) => prev.filter((item) => item !== option));
    setSelectedTones((prev) => prev.filter((item) => item !== option));
  }

  function handleSaveWork() {
    const snapshot = {
      idea: currentProject.idea || ideaResult,
      outline: currentProject.outline || outlineResult,
      chapters: currentProject.chapters.length ? currentProject.chapters : chapterResult ? [chapterResult] : []
    };

    if (!snapshot.idea && !snapshot.outline && !snapshot.chapters.length) {
      return;
    }

    const payload = {
      id: Date.now(),
      type: '作品',
      title:
        snapshot.idea?.projectTitle ||
        outlineForm.title ||
        chapterForm.projectTitle ||
        '未命名作品',
      subtitle:
        snapshot.outline?.summary ||
        snapshot.idea?.logline ||
        snapshot.chapters[0]?.synopsis ||
        '已保存创作项目',
      content: `灵感 ${snapshot.idea ? '已完成' : '未完成'} · 大纲 ${
        snapshot.outline ? '已完成' : '未完成'
      } · 已生成章节 ${snapshot.chapters.length} 篇`,
      createdAt: new Date().toLocaleString(),
      workflow: snapshot
    };

    setSavedWorks((prev) => [payload, ...prev]);
    setActiveTab('works');
  }

  function applyOutlineResult(data) {
    setOutlineResult(data);
    setChapterResult(null);
    setCurrentProject((prev) => ({
      ...prev,
      outline: data,
      chapters: [],
      selectedBlueprintIndex: data.chapterBlueprints?.length ? 0 : null
    }));

    if (data.chapterBlueprints?.length) {
      const firstBlueprint = data.chapterBlueprints[0];
      setChapterForm((prev) => ({
        ...prev,
        projectTitle: currentProject.idea?.projectTitle || outlineForm.title || prev.projectTitle,
        chapterIndex: 1,
        previousSummary: currentProject.idea?.logline || prev.previousSummary,
        chapterGoal: firstBlueprint,
        tensionPoint: data.plotArcs?.[0] || prev.tensionPoint,
        writingStyle: prev.writingStyle || ideaForm.tone
      }));
    }
  }

  function applyChapterResult(data) {
    setChapterResult(data);
    setCurrentProject((prev) => {
      const chapterIndex = Number(chapterForm.chapterIndex) || 1;
      const nextChapter = { ...data, chapterIndex };
      const others = prev.chapters.filter((item) => item.chapterIndex !== chapterIndex);
      return {
        ...prev,
        chapters: [...others, nextChapter].sort((a, b) => a.chapterIndex - b.chapterIndex)
      };
    });
  }

  function renderProjectContext() {
    return (
      <div className="project-context">
        <div className="project-context__meta">
          {workspaceTabs.map((item) => {
            const isDone =
              (item.key === 'idea' && currentProject.idea) ||
              (item.key === 'outline' && currentProject.outline) ||
              (item.key === 'chapter' && currentProject.chapters.length);
            const isOutlineLocked = item.key === 'outline' && !currentProject.idea;
            const isChapterLocked = item.key === 'chapter' && !currentProject.outline;
            const isLocked = isOutlineLocked || isChapterLocked;
            const tooltip = isOutlineLocked ? '请先生成灵感' : isChapterLocked ? '请先生成大纲' : '';

            return (
              <div
                key={item.key}
                className={`project-step-wrap ${isLocked ? 'locked' : ''}`}
                data-tooltip={tooltip}
              >
                <button
                  type="button"
                  className={`project-step ${workspaceTab === item.key ? 'active' : ''} ${
                    isDone ? 'is-done' : ''
                  } ${isLocked ? 'disabled' : ''}`}
                  onClick={() => {
                    if (isLocked) {
                      return;
                    }
                    setActiveTab('workspace');
                    setWorkspaceTab(item.key);
                  }}
                >
                  {item.label}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  function renderIdeaResult() {
    return (
      <div className="result-card">
        {renderProjectContext()}
        <div className="result-card__header">
          <div>
            <h3>{ideaResult.projectTitle}</h3>
            <p>{ideaResult.logline}</p>
          </div>
          <span className="result-badge">灵感已生成</span>
        </div>
        <div className="result-section-grid">
          <section>
            <h4>世界观设定</h4>
            <p>{ideaResult.worldSetting}</p>
          </section>
          <section>
            <h4>主角人设</h4>
            <p>{ideaResult.protagonistProfile}</p>
          </section>
          <section>
            <h4>重要配角</h4>
            {renderList(ideaResult.supportingCast)}
          </section>
          <section>
            <h4>核心冲突</h4>
            <p>{ideaResult.coreConflict}</p>
          </section>
          <section className="result-section--full">
            <h4>核心卖点</h4>
            {renderList(ideaResult.sellingPoints)}
          </section>
        </div>
        <div className="action-row">
          <button type="button" className="secondary-btn" onClick={() => setIdeaResult(null)}>
            重新生成
          </button>
          <button
            type="button"
            className="secondary-btn"
            onClick={() => {
              setActiveTab('workspace');
              setWorkspaceTab('outline');
            }}
          >
            继续生成大纲
          </button>
          <button type="button" className="primary-btn primary-btn--wide" onClick={handleSaveWork}>
            保存到我的作品
          </button>
        </div>
      </div>
    );
  }

  function renderOutlineResult() {
    return (
      <div className="result-card">
        {renderProjectContext()}
        <div className="result-card__header">
          <div>
            <h3>{outlineForm.title || '故事大纲'}</h3>
            <p>{outlineResult.summary}</p>
          </div>
          <span className="result-badge">大纲已生成</span>
        </div>
        <div className="result-section-grid">
          <section>
            <h4>剧情弧线</h4>
            {renderList(outlineResult.plotArcs)}
          </section>
          <section className="result-section--full">
            <h4>章节规划</h4>
            <div className="blueprint-list">
              {outlineResult.chapterBlueprints?.map((blueprint, index) => (
                <article key={blueprint} className="blueprint-item">
                  <div>
                    <strong>第 {index + 1} 章</strong>
                    <p>{blueprint}</p>
                  </div>
                  <button type="button" className="secondary-btn" onClick={() => prepareChapterFromBlueprint(index)}>
                    写这一章
                  </button>
                </article>
              ))}
            </div>
          </section>
        </div>
        <div className="action-row">
          <button type="button" className="secondary-btn" onClick={() => setOutlineResult(null)}>
            重新生成
          </button>
          <button
            type="button"
            className="secondary-btn"
            onClick={() => prepareChapterFromBlueprint(currentProject.selectedBlueprintIndex ?? 0)}
            disabled={!outlineResult.chapterBlueprints?.length}
          >
            继续写章节
          </button>
          <button type="button" className="primary-btn primary-btn--wide" onClick={handleSaveWork}>
            保存到我的作品
          </button>
        </div>
      </div>
    );
  }

  function renderChapterResult() {
    const nextBlueprintIndex =
      currentProject.selectedBlueprintIndex !== null ? currentProject.selectedBlueprintIndex + 1 : chapterForm.chapterIndex;

    return (
      <div className="result-card">
        {renderProjectContext()}
        <div className="result-card__header">
          <div>
            <h3>{chapterResult.chapterTitle}</h3>
            <p>{chapterResult.synopsis}</p>
          </div>
          <span className="result-badge">章节已生成</span>
        </div>
        <div className="hook-box">章节钩子：{chapterResult.hook}</div>
        <pre className="chapter-content">{chapterResult.content}</pre>
        <div className="action-row">
          <button type="button" className="secondary-btn" onClick={() => setChapterResult(null)}>
            重新生成
          </button>
          <button
            type="button"
            className="secondary-btn"
            onClick={() => prepareChapterFromBlueprint(nextBlueprintIndex)}
            disabled={!currentProject.outline?.chapterBlueprints?.[nextBlueprintIndex]}
          >
            继续下一章
          </button>
          <button type="button" className="primary-btn primary-btn--wide" onClick={handleSaveWork}>
            保存到我的作品
          </button>
        </div>
      </div>
    );
  }

  function renderWorksCard() {
    return (
      <div className="editor-card">
        <div className="editor-card__header">
          <div>
            <h3>我的作品</h3>
            <p>保存后的灵感、大纲和章节会显示在这里</p>
          </div>
          <span className="editor-card__count">{savedWorks.length} 条</span>
        </div>
        {savedWorks.length ? (
          <div className="works-list">
            {savedWorks.map((work) => (
              <article key={work.id} className="work-item">
                <div className="work-item__meta">
                  <span className="work-tag">{work.type}</span>
                  <time>{work.createdAt}</time>
                </div>
                <h4>{work.title}</h4>
                <p>{work.subtitle}</p>
                <div className="work-item__footer">{work.content}</div>
                {work.workflow ? (
                  <div className="work-progress">
                    <span className={work.workflow.idea ? 'is-done' : ''}>灵感</span>
                    <span className={work.workflow.outline ? 'is-done' : ''}>大纲</span>
                    <span className={work.workflow.chapters?.length ? 'is-done' : ''}>
                      章节 {work.workflow.chapters?.length || 0}
                    </span>
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h4>还没有保存的作品</h4>
            <p>生成灵感、大纲或章节后，点击“保存到我的作品”即可在这里查看。</p>
          </div>
        )}
      </div>
    );
  }

  function renderLibraryCard() {
    return (
      <div className="editor-card">
        <div className="editor-card__header">
          <div>
            <h3>创作灵感库</h3>
            <p>点击灵感卡片快速应用到灵感生成页</p>
          </div>
        </div>
        <div className="library-grid">
          {INSPIRATION_LIBRARY_DATA.map((group) => (
            <section key={group.category} className="library-group">
              <h4 className="library-group__title">{group.category}</h4>
              <div className="library-items">
                {group.items.map((item) => (
                  <article
                    key={item.title}
                    className="library-item-card"
                    onClick={() => {
                      setIdeaForm((prev) => ({ ...prev, prompt: `${item.title}：${item.desc}` }));
                      setActiveTab('workspace');
                      setWorkspaceTab('idea');
                    }}
                  >
                    <div className="library-item-card__icon">✦</div>
                    <div className="library-item-card__body">
                      <strong>{item.title}</strong>
                      <p>{item.desc}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    );
  }

  function renderEditorCard() {
    if (activeTab === 'works') {
      return renderWorksCard();
    }

    if (activeTab === 'library') {
      return renderLibraryCard();
    }

    if (workspaceTab === 'outline') {
      if (outlineResult) {
        return renderOutlineResult();
      }
      return (
        <div className="editor-card">
          {renderProjectContext()}
          <div className="editor-card__header">
            <div>
              <h3>大纲生成</h3>
              <p>基于灵感快速搭建完整故事骨架</p>
            </div>
          </div>
          {currentProject.idea ? (
            <div className="context-panel">
              <h4>继承自灵感</h4>
              <p>{currentProject.idea.logline}</p>
              <div className="context-panel__chips">
                <span>{currentProject.idea.projectTitle}</span>
                <span>{currentProject.idea.worldSetting}</span>
              </div>
            </div>
          ) : null}
          <div className="editor-form">
            <label className="editor-field">
              <span>项目标题</span>
              <input
                value={outlineForm.title}
                onChange={(e) => setOutlineForm({ ...outlineForm, title: e.target.value })}
              />
            </label>
            <label className="editor-field editor-field--full">
              <span>故事前提</span>
              <textarea
                value={outlineForm.premise}
                onChange={(e) => setOutlineForm({ ...outlineForm, premise: e.target.value })}
              />
            </label>
            <label className="editor-field">
              <span>主角定位</span>
              <input
                value={outlineForm.protagonist}
                onChange={(e) => setOutlineForm({ ...outlineForm, protagonist: e.target.value })}
              />
            </label>
            <label className="editor-field">
              <span>主题表达</span>
              <input
                value={outlineForm.theme}
                onChange={(e) => setOutlineForm({ ...outlineForm, theme: e.target.value })}
              />
            </label>
            <label className="editor-field editor-field--full">
              <span>世界设定</span>
              <textarea
                value={outlineForm.worldSetting}
                onChange={(e) => setOutlineForm({ ...outlineForm, worldSetting: e.target.value })}
              />
            </label>
            <label className="editor-field">
              <span>章节数量</span>
              <div className="input-with-suffix">
                <input
                  type="number"
                  value={outlineForm.targetChapterCount}
                  onChange={(e) =>
                    setOutlineForm({ ...outlineForm, targetChapterCount: Number(e.target.value) })
                  }
                />
                <span>章</span>
              </div>
            </label>
          </div>
          <div className="action-row">
            <button
              className="primary-btn primary-btn--wide"
              onClick={() =>
                handleGenerate('outline', () => generateOutline(outlineForm), applyOutlineResult)
              }
              disabled={loadingKey === 'outline'}
            >
              {loadingKey === 'outline' ? '生成中...' : '生成大纲'}
            </button>
            <button type="button" className="secondary-btn" onClick={fillRandomOutline}>
              随机一个
            </button>
          </div>
        </div>
      );
    }

    if (activeTab === 'workspace' && workspaceTab === 'chapter') {
      if (chapterResult) {
        return renderChapterResult();
      }
      return (
        <div className="editor-card">
          {renderProjectContext()}
          <div className="editor-card__header">
            <div>
              <h3>章节创作</h3>
              <p>设定章节目标与冲突点，生成更完整的正文草稿</p>
            </div>
          </div>
          {currentProject.outline ? (
            <div className="context-panel">
              <div className="context-panel__header">
                <h4>当前章节来源</h4>
                <span>从大纲自动继承</span>
              </div>
              <div className="blueprint-tabs">
                {currentProject.outline.chapterBlueprints?.map((blueprint, index) => (
                  <button
                    key={blueprint}
                    type="button"
                    className={`blueprint-tab ${
                      currentProject.selectedBlueprintIndex === index ? 'active' : ''
                    }`}
                    onClick={() => prepareChapterFromBlueprint(index)}
                  >
                    第 {index + 1} 章
                  </button>
                ))}
              </div>
              <p>{activeBlueprint || '选择某一章规划后，这里会显示本章目标。'}</p>
            </div>
          ) : null}
          <div className="editor-form">
            <label className="editor-field">
              <span>项目标题</span>
              <input
                value={chapterForm.projectTitle}
                onChange={(e) => setChapterForm({ ...chapterForm, projectTitle: e.target.value })}
              />
            </label>
            <label className="editor-field">
              <span>章节序号</span>
              <div className="input-with-suffix">
                <input
                  type="number"
                  value={chapterForm.chapterIndex}
                  onChange={(e) => setChapterForm({ ...chapterForm, chapterIndex: Number(e.target.value) })}
                />
                <span>章</span>
              </div>
            </label>
            <label className="editor-field editor-field--full">
              <span>前情摘要</span>
              <textarea
                value={chapterForm.previousSummary}
                onChange={(e) => setChapterForm({ ...chapterForm, previousSummary: e.target.value })}
              />
            </label>
            <label className="editor-field editor-field--full">
              <span>本章目标</span>
              <textarea
                value={chapterForm.chapterGoal}
                onChange={(e) => setChapterForm({ ...chapterForm, chapterGoal: e.target.value })}
              />
            </label>
            <label className="editor-field">
              <span>冲突点</span>
              <input
                value={chapterForm.tensionPoint}
                onChange={(e) => setChapterForm({ ...chapterForm, tensionPoint: e.target.value })}
              />
            </label>
            <label className="editor-field">
              <span>风格要求</span>
              <input
                value={chapterForm.writingStyle}
                onChange={(e) => setChapterForm({ ...chapterForm, writingStyle: e.target.value })}
              />
            </label>
          </div>
          <div className="action-row">
            <button
              className="primary-btn primary-btn--wide"
              onClick={() => handleGenerate('chapter', () => generateChapter(chapterForm), applyChapterResult)}
              disabled={loadingKey === 'chapter'}
            >
              {loadingKey === 'chapter' ? '生成中...' : '生成章节'}
            </button>
            <button type="button" className="secondary-btn" onClick={fillRandomChapter}>
              随机一个
            </button>
          </div>
        </div>
      );
    }

    if (ideaResult) {
      return renderIdeaResult();
    }

    return (
      <div className="editor-card">
        {renderProjectContext()}
        <div className="editor-card__header">
          <div>
            <h3>创意输入</h3>
            <p>输入题材与受众产出项目设定</p>
          </div>
        </div>
        <div className="editor-form">
          <label className="editor-field editor-field--full">
            <span className="field-label-with-count">
              <span>创意提示</span>
              <em>{ideaForm.prompt.length}/500</em>
            </span>
            <textarea
              maxLength={500}
              value={ideaForm.prompt}
              onChange={(e) => setIdeaForm({ ...ideaForm, prompt: e.target.value })}
            />
          </label>
          <label className="editor-field editor-field--full">
            <span>题材类型</span>
            <div className="tone-chips">
              {genreOptions.map((genre) => (
                <button
                  key={genre}
                  type="button"
                  className={`tone-chip ${selectedGenres.includes(genre) ? 'active' : ''}`}
                  onClick={() => toggleGenre(genre)}
                >
                  {genre}
                </button>
              ))}
              {customGenreOptions.map((genre) => (
                <button
                  key={genre}
                  type="button"
                  className={`tone-chip tone-chip--custom ${selectedGenres.includes(genre) ? 'active' : ''}`}
                  onClick={() => toggleGenre(genre)}
                >
                  {genre}
                  <span
                    className="tone-chip__remove"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeCustomGenre(genre);
                    }}
                  >
                    ×
                  </span>
                </button>
              ))}
              <button
                type="button"
                className="tone-link"
                onClick={() => setShowCustomGenreInput((prev) => !prev)}
              >
                + 自定义
              </button>
            </div>
            {showCustomGenreInput ? (
              <div className="tone-customizer">
                <input
                  value={customGenreInput}
                  placeholder="输入自定义题材，如：克苏鲁、废土经营"
                  onChange={(e) => setCustomGenreInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addCustomGenre();
                    }
                  }}
                />
                <button type="button" className="tone-add-btn" onClick={addCustomGenre}>
                  添加
                </button>
              </div>
            ) : null}
            {!selectedGenres.length ? <p className="tone-hint">请选择至少一种题材类型。</p> : null}
            <p className="tone-hint">已选题材：{selectedGenres.length ? selectedGenres.join('、') : '未选择'}</p>
          </label>
          <label className="editor-field">
            <span>目标字数</span>
            <div className="input-with-suffix">
              <input
                type="number"
                value={ideaForm.targetWords}
                onChange={(e) => setIdeaForm({ ...ideaForm, targetWords: Number(e.target.value) })}
              />
              <span>字</span>
            </div>
          </label>
          <label className="editor-field">
            <span>受众群体</span>
            <input
              value={ideaForm.audience}
              placeholder="例如：青少年、女性向、科幻爱好者"
              onChange={(e) => setIdeaForm({ ...ideaForm, audience: e.target.value })}
            />
          </label>
          <div className="editor-field editor-field--full">
              <span>风格偏好</span>
            <div className="tone-chips">
                {defaultToneOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={`tone-chip ${selectedTones.includes(option) ? 'active' : ''}`}
                    onClick={() => toggleTone(option)}
                  >
                    {option}
                  </button>
                ))}
                {customToneOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={`tone-chip tone-chip--custom ${selectedTones.includes(option) ? 'active' : ''}`}
                    onClick={() => toggleTone(option)}
                  >
                    {option}
                    <span
                      className="tone-chip__remove"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeCustomTone(option);
                      }}
                    >
                      ×
                    </span>
                  </button>
                ))}
                <button
                  type="button"
                  className="tone-link"
                  onClick={() => setShowCustomToneInput((prev) => !prev)}
                >
                  + 自定义
                </button>
              </div>
              {showCustomToneInput ? (
                <div className="tone-customizer">
                  <input
                    value={customToneInput}
                    placeholder="输入自定义风格，如：克苏鲁、第一人称"
                    onChange={(e) => setCustomToneInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addCustomTone();
                      }
                    }}
                  />
                  <button type="button" className="tone-add-btn" onClick={addCustomTone}>
                    添加
                  </button>
                </div>
              ) : null}
              {!selectedTones.length ? <p className="tone-hint">请选择至少一种风格偏好。</p> : null}
              <p className="tone-hint">已选风格：{selectedTones.length ? selectedTones.join('、') : '未选择'}</p>
            </div>
        </div>
        <div className="action-row">
          <button
            className="primary-btn primary-btn--wide"
            onClick={() =>
              handleGenerate('idea', () => generateIdea(ideaForm), applyIdeaResult)
            }
            disabled={loadingKey === 'idea'}
          >
            {loadingKey === 'idea' ? '生成中...' : '生成灵感'}
          </button>
          <button type="button" className="secondary-btn" onClick={fillRandomIdea}>
            随机一个
          </button>
        </div>
      </div>
    );
  }

  function toggleTheme() {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }

  function toggleUiSetting(key) {
    setUiSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  return (
    <div className={`page-frame ${theme === 'dark' ? 'theme-dark' : 'theme-light'} ${uiSettings.reduceMotion ? 'reduce-motion' : ''}`}>
      <div className="app-shell">
        <aside className="sidebar">
          <div className="brand-block">
            <div className="brand-icon">🪶</div>
            <div>
              <p className="brand-caption">LLM Novel Studio</p>
              <h1>小说创作工具</h1>
              <p className="brand-subtitle">AI 助你打造精彩故事</p>
            </div>
          </div>

          <nav className="side-menu">
            {sideMenus.map((item) => (
              <button
                key={item.key}
                type="button"
                className={`side-menu__item ${activeTab === item.key ? 'active' : ''}`}
                onClick={() => {
                  setActiveTab(item.key);
                }}
              >
                <span className="side-menu__icon">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="promo-card">
            <h3>让 AI 成为你的创作伙伴</h3>
            <p>从灵感到成稿，激发无限可能</p>
            <button
              type="button"
              className="promo-btn"
              onClick={() => {
                setActiveTab('workspace');
                setWorkspaceTab('idea');
              }}
            >
              开始创作
            </button>
          </div>

          <div className="sidebar-footer">
            <div className="sidebar-tools">
              <button
                type="button"
                className={`sidebar-tool-btn ${theme === 'dark' ? 'active' : ''}`}
                title={theme === 'dark' ? '切换到明亮模式' : '切换到暗色模式'}
                onClick={toggleTheme}
              >
                {theme === 'dark' ? '☀' : '☾'}
              </button>
              <div className="settings-anchor">
                <button
                  type="button"
                  className={`sidebar-tool-btn ${settingsOpen ? 'active' : ''}`}
                  title="打开设置"
                  onClick={() => setSettingsOpen((prev) => !prev)}
                >
                  ⚙
                </button>
                {settingsOpen ? (
                  <div className="settings-popover">
                    <div className="settings-popover__header">
                      <strong>界面设置</strong>
                      <button type="button" onClick={() => setSettingsOpen(false)}>
                        ×
                      </button>
                    </div>
                    <label className="settings-item">
                      <span>显示热门题材推荐</span>
                      <input
                        type="checkbox"
                        checked={uiSettings.showTrending}
                        onChange={() => toggleUiSetting('showTrending')}
                      />
                    </label>
                    <label className="settings-item">
                      <span>显示创作小贴士</span>
                      <input
                        type="checkbox"
                        checked={uiSettings.showTips}
                        onChange={() => toggleUiSetting('showTips')}
                      />
                    </label>
                    <label className="settings-item">
                      <span>减少界面动效</span>
                      <input
                        type="checkbox"
                        checked={uiSettings.reduceMotion}
                        onChange={() => toggleUiSetting('reduceMotion')}
                      />
                    </label>
                  </div>
                ) : null}
              </div>
            </div>
            <div className="profile-card">
              <div className="profile-avatar">作</div>
              <div>
                <strong>创作者</strong>
                <span>VIP</span>
              </div>
            </div>
          </div>
        </aside>

        <main className="content">
          <header className="content-header">
            <div>
              <div className="content-title-row">
                <span className="content-title-icon">✦</span>
                <h2>{currentTitle}</h2>
              </div>
              <p>{currentSubtitle}</p>
            </div>
          </header>

          <section className="feature-grid">
            {featureCards.map((item) => (
              <article
                key={item.key}
                className="feature-card"
              >
                <span className="feature-card__icon">{item.icon}</span>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.desc}</p>
                </div>
              </article>
            ))}
          </section>

          {error ? <div className="error-banner">请求失败：{error}</div> : null}

          <section className="workspace-grid">
            <div className="workspace-main">{renderEditorCard()}</div>

            <aside className="workspace-side">
              {uiSettings.showTrending ? (
                <section className="side-panel">
                  <div className="side-panel__header">
                    <h3>🔥 热门题材推荐</h3>
                    <button type="button" onClick={refreshTrendingTopics}>↻ 换一换</button>
                  </div>
                  <div className="topic-list">
                    {currentTrendingTopics.map((topic, index) => (
                      <article key={topic.title} className="topic-item">
                        <div className={`topic-thumb topic-thumb--${(index % 4) + 1}`}></div>
                        <div className="topic-copy">
                          <strong>{topic.title}</strong>
                          <span>{topic.tags}</span>
                        </div>
                        <em>🔥 {topic.heat}</em>
                      </article>
                    ))}
                  </div>
                </section>
              ) : null}

              {uiSettings.showTips ? (
                <section className="side-panel side-panel--tips">
                  <div className="side-panel__header">
                    <h3>创作小贴士</h3>
                  </div>
                  <ul className="tips-list">
                    {creationTips.map((tip) => (
                      <li key={tip}>{tip}</li>
                    ))}
                  </ul>
                </section>
              ) : null}

              {!uiSettings.showTrending && !uiSettings.showTips ? (
                <section className="side-panel side-panel--empty">
                  <div className="side-panel__header">
                    <h3>侧栏已精简</h3>
                  </div>
                  <p className="empty-text">你已在设置中隐藏右侧信息模块，可随时重新开启。</p>
                </section>
              ) : null}
            </aside>
          </section>

        </main>
      </div>
    </div>
  );
}

export default App;
