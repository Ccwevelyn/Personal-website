/**
 * /hello 数字名片 — 所有对外文案与链接集中在此，改这里即可，不必改页面。
 *
 * 常用修改：
 * 1. HELLO_SCENE          招聘 hiring / 交流 networking / 展示 showcase（只改主按钮顺序）
 * 2. HELLO_FEATURED_ID    线下想先讲的项目
 * 3. HELLO_MORE_IDS       另外 2–3 个作品
 * 4. HELLO_PROFILE        姓名、身份、问候、头像、徽记
 * 5. HELLO_LINKS          邮箱、LinkedIn、微信等；留空的项不会显示。主按钮：中文有微信则「加微信」，否则 LinkedIn
 * 6. HELLO_RESUME         中英文简历 PDF；缺哪边就藏哪边
 * 7. HELLO_PROJECTS       名片上的短介绍、封面、视频；详情仍链到 /portfolio#id
 *
 * 二维码请始终指向 https://ccwevelyn.xyz/hello ，不要改路径。
 */

export const HELLO_SITE_URL = "https://ccwevelyn.xyz";
export const HELLO_PATH = "/hello";

/** "hiring" | "networking" | "showcase" */
export const HELLO_SCENE = "networking";

export const HELLO_SCENE_ACTIONS = {
  hiring: ["resume", "contact"],
  networking: ["contact", "resume"],
  showcase: ["resume", "contact"],
};

export const HELLO_PROFILE = {
  familyName: "Cui",
  givenName: "Congwen",
  familyNameZh: "崔",
  givenNameZh: "藂文",
  preferredName: "Evelyn",
  displayName: {
    zh: "崔藂文 · Evelyn",
    en: "CUI Congwen · Evelyn",
  },
  headline: {
    zh: "计算学本科 · 关注人如何与系统一起做决定",
    en: "Computing student · I care how people and systems decide",
  },
  greeting: {
    zh: "终于等到你。",
    en: "There you are.",
  },
  org: {
    zh: "澳门理工大学",
    en: "Macao Polytechnic University",
  },
  role: {
    zh: "计算学本科在读",
    en: "BSc Computing",
  },
  avatar: "/hello/avatar.png?v=3",
  avatarAlt: {
    zh: "崔藂文的头像",
    en: "Portrait of CUI Congwen · Evelyn",
  },
  emblem: "/site-logo.png",
  emblemAlt: {
    zh: "个人徽记",
    en: "Personal mark",
  },
};

/**
 * 留空字符串 / null 的项会在页面上隐藏，不会出现无效链接。
 * 主联系动作：中文优先微信，否则 LinkedIn。电话不单独做成按钮。
 */
export const HELLO_LINKS = {
  email: "ccwevelyn@gmail.com",
  schoolEmail: "P2321167@mpu.edu.mo",
  phone: "+86 18518138586",
  phoneTel: "+8618518138586",
  linkedin: "https://www.linkedin.com/in/congwen-cui",
  github: "https://github.com/Ccwevelyn",
  website: HELLO_SITE_URL,
  wechat: "",
  xiaohongshu: "",
};

export const HELLO_VCARD = {
  includePhone: true,
  includeSchoolEmail: true,
  includeGithub: true,
};

export const HELLO_RESUME = {
  zh: "/hello/CUI_Congwen_CV_zh.pdf",
  en: "/hello/Congwen_Cui_CV.pdf",
};

export const HELLO_VISUAL_PORTFOLIO = {
  href: "/visual-portfolio",
  cover: "/hello/visual-portfolio-cover.jpg",
  coverAlt: {
    zh: "Visual Portfolio 封面",
    en: "Cover of the visual portfolio",
  },
  title: {
    zh: "Visual Portfolio",
    en: "Visual Portfolio",
  },
  summary: {
    zh: "把经历和作品收成可以一页页往下翻的画面。",
    en: "Work and path, drawn as pages you scroll.",
  },
};

export const HELLO_FEATURED_ID = "until-later";

export const HELLO_MORE_IDS = [
  "my-plan",
  "ai-driven-master-application",
  "silence-love",
];

export const HELLO_PROJECTS = {
  "until-later": {
    id: "until-later",
    cover: "/portfolio/until-later/cover.jpg",
    coverAlt: {
      zh: "短片《Until Later》剧照：窗纱后的室内光",
      en: "Still from Until Later: light through a window curtain",
    },
    title: {
      zh: "Until Later · 等以后",
      en: "Until Later",
    },
    summary: {
      zh: "我答应带去看世界的那只猫，后来写进了一部短片。",
      en: "A short film about a cat I promised to take around the world.",
    },
    contribution: {
      zh: "编剧、角色定妆、图生视频，并在剪映完成成片。",
      en: "Script, character stills, image-to-video, then the cut in CapCut.",
    },
    video: "/portfolio/videos/until-later.mp4",
    caption: {
      zh: "第一人称短片：从猫来家、我去外地读书，写到那个冬天。工具用来稳住同一张脸和同一只猫；故事是我的。",
      en: "A first-person film from the day the cat came home, through the years away at university, to that winter. The tools kept one face and one cat consistent. The story is mine.",
    },
    href: "/portfolio#until-later",
  },
  "ai-driven-master-application": {
    id: "ai-driven-master-application",
    cover: "/portfolio/ai-driven-master-application/readme.png",
    coverAlt: {
      zh: "AI-driven Master Application 仓库说明截图",
      en: "Screenshot of the AI-driven Master Application README",
    },
    title: {
      zh: "AI-driven Master Application",
      en: "AI-driven Master Application",
    },
    summary: {
      zh: "把我自己的硕士申请跟进过程，收成一套可再跑的流程。",
      en: "A lived application process turned into a procedure I can run again.",
    },
    contribution: {
      zh: "一个文件夹、三份空白工作簿，以及「只摘官方页面」的规则。文章与 GitHub 仓库可核对。",
      en: "One folder, three blank workbooks, and rules that only take facts from official pages. The article and GitHub repo can be checked.",
    },
    video: "/portfolio/videos/application-progress-skill.mp4",
    caption: {
      zh: "Skill 只是形式：记下我实际如何跟申请，而不是发明一份漂亮流程。",
      en: "The skill is only the form: how I actually kept track, not an invented workflow.",
    },
    href: "/portfolio#ai-driven-master-application",
  },
  "my-plan": {
    id: "my-plan",
    cover: "/interact/projects/my-plan-ai.png",
    coverAlt: {
      zh: "My Plan 的 AI 规划界面",
      en: "My Plan AI planning screen",
    },
    title: {
      zh: "My Plan",
      en: "My Plan",
    },
    summary: {
      zh: "本地优先的计划工具：AI 一次只问一个缺口，再把任务写进日历。",
      en: "Local-first planner: AI asks one gap at a time, then writes tasks onto a calendar.",
    },
    href: "/portfolio#my-plan",
  },
  "silence-love": {
    id: "silence-love",
    cover: "/interact/projects/silence-love.png",
    coverAlt: {
      zh: "Silence Love 手势互动画面",
      en: "Silence Love gesture interaction still",
    },
    title: {
      zh: "Silence Love",
      en: "Silence Love",
    },
    summary: {
      zh: "多语「我爱你」汇成一个手语手势，由 MediaPipe 实时读取。",
      en: "Multilingual “I love you” lines gather into a sign-language gesture, read live with MediaPipe.",
    },
    href: "/portfolio#silence-love",
  },
};

export const HELLO_ABOUT = {
  body: {
    zh: "我在澳门理工大学读计算学本科。实习里做过企业 AI Agent 的工作流与检索路由，也做过临床筛查相关的软件与测试。我关心系统如何先读懂人的状态，再决定要不要介入。",
    en: "I'm a Computing student at Macao Polytechnic University. Internships have included enterprise AI Agent workflows and retrieval routing, and software work around clinical screening. I care about systems that read a person's state first, then decide whether to step in.",
  },
  lookingFor: {
    zh: "目前在申请硕士，希望继续走 Human-Centered AI：情感计算、辅助系统，以及人仍主导的 Agent。",
    en: "I'm applying for a master's, and want to keep going in Human-Centered AI — affective computing, assistive systems, and agents that leave the person in charge.",
  },
};

export const HELLO_COPY = {
  zh: {
    langZh: "中文",
    langEn: "EN",
    langSwitch: "界面语言",
    resume: "查看简历",
    contact: "LinkedIn",
    wechat: "加微信",
    linkedin: "LinkedIn",
    email: "邮箱",
    github: "GitHub",
    website: "个人网站",
    visual: "作品集",
    openVisual: "翻看",
    back: "返回",
    openVisualPdf: "打开 PDF",
    visualLoading: "正在载入…",
    featured: "我最近在做",
    watch: "观看演示",
    viewProject: "查看项目",
    more: "更多作品",
    details: "详情",
    about: "关于我",
    fullSite: "访问完整个人网站",
    contactTitle: "联系方式",
    downloadResume: "下载 PDF",
    otherResume: "英文简历",
    share: "分享此页",
    copied: "链接已复制",
    copyFailed: "复制失败，请手动复制地址栏链接",
    shareTitle: "崔藂文 · Evelyn",
    resumeTitle: "简历",
    resumeFallback: "当前为英文简历",
    close: "关闭",
    openPdf: "在新标签打开",
    videoSummary: "影片概要",
    playVideo: "加载并播放演示",
  },
  en: {
    langZh: "中文",
    langEn: "EN",
    langSwitch: "Language",
    resume: "View resume",
    contact: "LinkedIn",
    wechat: "WeChat",
    linkedin: "LinkedIn",
    email: "Email",
    github: "GitHub",
    website: "Website",
    visual: "Portfolio",
    openVisual: "Open",
    back: "Back",
    openVisualPdf: "Open PDF",
    visualLoading: "Loading…",
    featured: "What I’m working on",
    watch: "Watch demo",
    viewProject: "View project",
    more: "Selected work",
    details: "Details",
    about: "About",
    fullSite: "Open the full site",
    contactTitle: "Contact",
    downloadResume: "Download PDF",
    otherResume: "中文简历",
    share: "Share",
    copied: "Link copied",
    copyFailed: "Could not copy. Please copy the URL from the address bar.",
    shareTitle: "CUI Congwen · Evelyn",
    resumeTitle: "Resume",
    resumeFallback: "English resume",
    close: "Close",
    openPdf: "Open in new tab",
    videoSummary: "Synopsis",
    playVideo: "Load and play demo",
  },
};

export const HELLO_OG = {
  image: `${HELLO_SITE_URL}/hello/avatar.jpg`,
  imageAlt: "CUI Congwen · Evelyn",
};

export function helloText(dict, lang) {
  if (!dict) return "";
  return dict[lang] || dict.en || dict.zh || "";
}

export function helloPageUrl() {
  return `${HELLO_SITE_URL}${HELLO_PATH}`;
}

export function getPrimaryActions() {
  return HELLO_SCENE_ACTIONS[HELLO_SCENE] ?? HELLO_SCENE_ACTIONS.networking;
}

export function getFeaturedProject() {
  return HELLO_PROJECTS[HELLO_FEATURED_ID] ?? null;
}

export function getMoreProjects() {
  return HELLO_MORE_IDS.map((id) => HELLO_PROJECTS[id]).filter(Boolean);
}

export function getResumeForLang(lang) {
  const current = HELLO_RESUME[lang];
  if (current) {
    return { href: current, lang, fallback: false };
  }
  const other = lang === "zh" ? "en" : "zh";
  if (HELLO_RESUME[other]) {
    return { href: HELLO_RESUME[other], lang: other, fallback: true };
  }
  return null;
}

export function getOtherResume(lang) {
  const current = getResumeForLang(lang);
  const other = lang === "zh" ? "en" : "zh";
  if (!HELLO_RESUME[other]) return null;
  if (current && current.href === HELLO_RESUME[other]) return null;
  return { href: HELLO_RESUME[other], lang: other };
}

function vcardEscape(value) {
  return String(value ?? "")
    .replaceAll("\\", "\\\\")
    .replaceAll("\n", "\\n")
    .replaceAll(",", "\\,")
    .replaceAll(";", "\\;");
}

export function buildVCard(lang = "en") {
  const isZh = lang === "zh";
  const fn = helloText(HELLO_PROFILE.displayName, lang);
  const title = helloText(HELLO_PROFILE.headline, lang);
  const org = helloText(HELLO_PROFILE.org, lang);
  const note = [helloText(HELLO_PROFILE.greeting, lang), helloPageUrl()]
    .filter(Boolean)
    .join(" ");

  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "PRODID:-//ccwevelyn.xyz//hello//EN",
    isZh
      ? `N;CHARSET=UTF-8:${vcardEscape(HELLO_PROFILE.familyNameZh)};${vcardEscape(HELLO_PROFILE.givenNameZh)};;${vcardEscape(HELLO_PROFILE.preferredName)};`
      : `N:${vcardEscape(HELLO_PROFILE.familyName)};${vcardEscape(HELLO_PROFILE.givenName)};;${vcardEscape(HELLO_PROFILE.preferredName)};`,
    `FN;CHARSET=UTF-8:${vcardEscape(fn)}`,
    `NICKNAME:${vcardEscape(HELLO_PROFILE.preferredName)}`,
    org ? `ORG;CHARSET=UTF-8:${vcardEscape(org)}` : "",
    title ? `TITLE;CHARSET=UTF-8:${vcardEscape(title)}` : "",
    HELLO_LINKS.email ? `EMAIL;TYPE=INTERNET;TYPE=PREF:${HELLO_LINKS.email}` : "",
    HELLO_VCARD.includeSchoolEmail && HELLO_LINKS.schoolEmail
      ? `EMAIL;TYPE=INTERNET;TYPE=WORK:${HELLO_LINKS.schoolEmail}`
      : "",
    HELLO_VCARD.includePhone && HELLO_LINKS.phoneTel
      ? `TEL;TYPE=CELL:${HELLO_LINKS.phoneTel}`
      : "",
    HELLO_LINKS.website ? `URL:${HELLO_LINKS.website}` : "",
    HELLO_LINKS.linkedin ? `URL:${HELLO_LINKS.linkedin}` : "",
    HELLO_VCARD.includeGithub && HELLO_LINKS.github ? `URL:${HELLO_LINKS.github}` : "",
    `NOTE;CHARSET=UTF-8:${vcardEscape(note)}`,
    "END:VCARD",
  ];

  return `${lines.filter(Boolean).join("\r\n")}\r\n`;
}

export function getConnectAction(lang) {
  const copy = HELLO_COPY[lang] ?? HELLO_COPY.en;
  if (lang === "zh" && HELLO_LINKS.wechat) {
    return {
      id: "wechat",
      href: HELLO_LINKS.wechat,
      label: copy.wechat,
      external: true,
    };
  }
  if (HELLO_LINKS.linkedin) {
    return {
      id: "linkedin",
      href: HELLO_LINKS.linkedin,
      label: copy.linkedin,
      external: true,
    };
  }
  if (HELLO_LINKS.wechat) {
    return {
      id: "wechat",
      href: HELLO_LINKS.wechat,
      label: copy.wechat,
      external: true,
    };
  }
  return null;
}

export function getVisibleSocials(lang) {
  const copy = HELLO_COPY[lang] ?? HELLO_COPY.en;
  const items = [
    HELLO_LINKS.linkedin && {
      id: "linkedin",
      href: HELLO_LINKS.linkedin,
      label: copy.linkedin,
      external: true,
    },
    HELLO_LINKS.email && {
      id: "email",
      href: `mailto:${HELLO_LINKS.email}`,
      label: copy.email,
      external: false,
    },
    HELLO_LINKS.github && {
      id: "github",
      href: HELLO_LINKS.github,
      label: copy.github,
      external: true,
    },
    HELLO_LINKS.website && {
      id: "website",
      href: HELLO_LINKS.website,
      label: copy.website,
      external: false,
    },
    HELLO_LINKS.wechat && {
      id: "wechat",
      href: HELLO_LINKS.wechat,
      label: copy.wechat,
      external: true,
    },
    HELLO_LINKS.xiaohongshu && {
      id: "xiaohongshu",
      href: HELLO_LINKS.xiaohongshu,
      label: "小红书",
      external: true,
    },
  ];
  return items.filter(Boolean);
}

export const HELLO_PLACEHOLDERS = [
  {
    id: "resume-zh",
    ready: Boolean(HELLO_RESUME.zh),
    where: "src/data/helloCard.js → HELLO_RESUME.zh",
    need: "中文简历：/hello/CUI_Congwen_CV_zh.pdf",
  },
  {
    id: "wechat",
    ready: Boolean(HELLO_LINKS.wechat),
    where: "src/data/helloCard.js → HELLO_LINKS.wechat",
    need: "对外微信或二维码链接（不需要则保持为空）",
  },
  {
    id: "xiaohongshu",
    ready: Boolean(HELLO_LINKS.xiaohongshu),
    where: "src/data/helloCard.js → HELLO_LINKS.xiaohongshu",
    need: "小红书主页（不需要则保持为空）",
  },
  {
    id: "avatar",
    ready: true,
    where: "src/data/helloCard.js → HELLO_PROFILE.avatar",
    need: "头像路径；当前为 /hello/avatar.png",
  },
  {
    id: "emblem",
    ready: true,
    where: "src/data/helloCard.js → HELLO_PROFILE.emblem",
    need: "若吊坠有单独徽记照片/矢量，替换 /site-logo.png",
  },
  {
    id: "subtitles",
    ready: false,
    where: "HELLO_PROJECTS[id].caption / 可另加 .vtt",
    need: "演示视频目前用文字摘要；若有字幕文件，可再接到 <track>",
  },
];
