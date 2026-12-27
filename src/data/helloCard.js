/**
 * /hello 数字名片 — 所有对外文案与链接集中在此，改这里即可，不必改页面。
 *
 * 常用修改：
 * 1. HELLO_SCENE          招聘 hiring / 交流 networking / 展示 showcase（只改主按钮顺序）
 * 2. HELLO_SELECTED_IDS   精选四项，按时间从新到旧
 * 3. HELLO_MORE_IDS       另外作品；空则不显示
 * 5. HELLO_PROFILE        姓名、身份、问候、头像、徽记
 * 6. HELLO_LINKS          邮箱、LinkedIn、微信等；留空的项不会显示
 * 7. HELLO_RESUME         中英文简历 PDF；缺哪边就藏哪边
 * 8. HELLO_PROJECTS       名片上的短介绍、封面、视频；详情留在 /hello 页内打开
 *
 * 二维码请始终指向 https://ccwevelyn.xyz/hello ，不要改路径。
 */

export const HELLO_SITE_URL = "https://ccwevelyn.xyz";
export const HELLO_PATH = "/hello";

/** "hiring" | "networking" | "showcase" */
export const HELLO_SCENE = "networking";

export const HELLO_SCENE_ACTIONS = {
  hiring: ["resume", "contact"],
  networking: ["resume", "contact"],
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
    zh: "计算学本科 · Human-Centered AI",
    en: "Computing · Human-Centered AI",
  },
  focus: {
    zh: "关注人如何与系统一起做决定。",
    en: "How people and systems decide together.",
  },
  greeting: {
    zh: "很高兴刚才和你聊了聊。",
    en: "Glad we got to talk just now.",
  },
  org: {
    zh: "澳门理工大学",
    en: "Macao Polytechnic University",
  },
  role: {
    zh: "计算学本科在读",
    en: "BSc Computing",
  },
  avatar: "/hello/portrait-outdoors.jpg?v=2",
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

export const HELLO_RESUME_FILENAME = {
  zh: "CV-崔藂文.pdf",
  en: "CV-Congwen CUI.pdf",
};

export const HELLO_VISUAL_PORTFOLIO = {
  href: "/visual-portfolio",
  cover: "/hello/visual-portfolio-thumb.jpg",
  coverAlt: {
    zh: "图像作品集里的一格：书桌前的人",
    en: "A panel from the visual portfolio: someone at a desk",
  },
  title: {
    zh: "图像作品集",
    en: "Visual portfolio",
  },
  summary: {
    zh: "翻看我的经历与作品。",
    en: "Flip through my path and work.",
  },
};

/** 精选四项：按结束时间从新到旧；同月结束时，开始更晚的在前 */
export const HELLO_SELECTED_IDS = [
  "mri-thesis",
  "until-later",
  "ai-driven-master-application",
  "isp-online-shopping",
];

export const HELLO_COMMUNITY_IDS = ["beenthere-notes"];

export const HELLO_FRONT_IDS = HELLO_SELECTED_IDS;

export const HELLO_FEATURED_ID = null;

export const HELLO_MORE_IDS = [];

export const HELLO_PROJECTS = {
  "until-later": {
    id: "until-later",
    cover: "/portfolio/until-later/poster.jpg?v=2",
    coverAlt: {
      zh: "短片《Until Later》封面：海边日落，标题「等以后」",
      en: "Until Later poster: sunset on the beach, title 等以后",
    },
    title: {
      zh: "Until Later",
      en: "Until Later",
    },
    category: {
      zh: "短片",
      en: "Film",
    },
    meta: {
      zh: "编剧 · AIGC · 视频剪辑",
      en: "Writing · AIGC · video editing",
    },
    period: {
      zh: "2026.11—2026.12",
      en: "Nov–Dec 2026",
    },
    summary: {
      zh: "一部关于猫、陪伴与离别的 AI 辅助个人短片，由我构思故事并完成视频剪辑。",
      en: "An AI-assisted personal short film about a cat, companionship, and loss, based on my story and edited by me.",
    },
    skills: [
      { zh: "编剧", en: "Writing" },
      { zh: "AIGC", en: "AIGC" },
      { zh: "视频剪辑", en: "Video editing" },
    ],
    contribution: {
      zh: "独立完成编剧、AI 画面制作与视频剪辑。剪映用于成片剪辑。",
      en: "Wrote, generated, and edited the film. CapCut was the editing tool.",
    },
    did: {
      zh: [
        "做了一部关于曾答应带去看世界的那只猫的个人短片。",
        "构思故事与叙事结构，在我的创作方向下用 LLM 起草并改稿。",
        "做 AI 角色参考图，并用图生视频保持镜头间视觉一致。",
        "在剪映里剪成片，用镜头选择、顺序与节奏讲故事。",
      ],
      en: [
        "Created a personal short film about a cat I once promised to take around the world.",
        "Developed the story concept and narrative structure, using an LLM to draft and refine the script under my creative direction.",
        "Developed AI-generated character reference images and used image-to-video tools to maintain visual consistency across shots.",
        "Edited the final film in CapCut, shaping the story through shot selection, sequencing, and pacing.",
      ],
    },
    cta: "film",
    video: "/portfolio/videos/until-later.mp4",
    caption: {
      zh: "第一人称短片：从猫来家、我去外地读书，写到那个冬天。工具用来稳住同一张脸和同一只猫；成片在剪映里剪辑。故事是我的。",
      en: "A first-person film from the day the cat came home, through the years away at university, to that winter. The tools kept one face and one cat consistent; the cut was in CapCut. The story is mine.",
    },
    href: "/portfolio#until-later",
  },
  "ai-driven-master-application": {
    id: "ai-driven-master-application",
    cover: "/portfolio/ai-driven-master-application/cover.jpg?v=2",
    thumb: "/hello/ai-application-cover.jpg?v=2",
    thumbImages: ["/hello/ai-application-cover.jpg?v=2", "/portfolio/ai-driven-master-application/cover.jpg"],
    coverAlt: {
      zh: "申请文件夹和三张表：Programme information、Programme status、Recommendation plan",
      en: "Application folder with Programme information, Programme status, and Recommendation plan sheets",
    },
    title: {
      zh: "AI-driven Master Application",
      en: "AI-driven Master Application",
    },
    category: {
      zh: "工程",
      en: "Engineering",
    },
    meta: {
      zh: "Agent Skill · 工作流 · 2026.10—2026.12",
      en: "Agent Skill · Workflow · Oct–Dec 2026",
    },
    period: {
      zh: "2026.10—2026.12",
      en: "Oct–Dec 2026",
    },
    summary: {
      zh: "一个辅助硕士申请的 Agent Skill，用官网信息整理选校、申请进度与推荐信跟进表。",
      en: "An agent skill that organizes official programme information, application progress, and recommendation tracking into three workbooks.",
    },
    skills: [
      { zh: "Agent Skill", en: "Agent Skill" },
      { zh: "工作流设计", en: "Workflow design" },
    ],
    contribution: {
      zh: "流程设计 · 实现",
      en: "Workflow design · Implementation",
    },
    did: {
      zh: [
        "把硕士申请过程做成可复用流程：一个申请文件夹、三份空白工作簿，以及哪些信息取自院校官网的规则。",
        "套件包含 agent skill、SKILL.md、初始化脚本，以及项目信息、申请状态、推荐信计划的空白 Excel 模板。",
      ],
      en: [
        "Turned a master's application process into a repeatable workflow: one application folder, three blank workbooks, and rules for what comes from official programme pages.",
        "The kit includes an agent skill, SKILL.md, an init script, and blank Excel templates for programme information, application status, and recommendation plans.",
      ],
    },
    cta: "explore",
    video: "/portfolio/videos/application-progress-skill.mp4?v=xlsx",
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
    category: {
      zh: "工程",
      en: "Engineering",
    },
    summary: {
      zh: "本地优先的计划工具：AI 一次只问一个缺口，再把任务写进日历。",
      en: "Local-first planner: AI asks one gap at a time, then writes tasks onto a calendar.",
    },
    skills: [
      { zh: "本地优先", en: "Local-first" },
      { zh: "日历", en: "Calendar" },
    ],
    cta: "explore",
    video: "/portfolio/videos/my_plan.mp4",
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
  "mri-thesis": {
    id: "mri-thesis",
    cover: "/hello/mri-figure.jpg?v=1",
    thumb: "/hello/mri-cover.jpg?v=4",
    thumbImages: ["/hello/mri-cover.jpg?v=4", "/hello/mri-figure.jpg?v=1"],
    coverAlt: {
      zh: "BraTS 病例切片：真实影像、合成结果与肿瘤区域对照",
      en: "BraTS slices comparing real scans, synthesized volumes, and tumour regions",
    },
    title: {
      zh: "MRI 合成质量与下游分割",
      en: "MRI Synthesis Quality and Downstream Segmentation",
    },
    category: {
      zh: "研究",
      en: "Research",
    },
    meta: {
      zh: "本科研究 · 2026.08—至今",
      en: "Undergraduate research · Aug 2026–present",
    },
    period: {
      zh: "2026.08—至今",
      en: "Aug 2026–present",
    },
    role: {
      zh: "本科研究",
      en: "Undergraduate research",
    },
    summary: {
      zh: "一项本科研究，评估合成 MRI 的图像质量指标能否反映下游脑肿瘤分割表现。",
      en: "An undergraduate study evaluating whether synthetic MRI quality metrics reflect downstream brain-tumor segmentation performance.",
    },
    skills: [
      { zh: "统计", en: "Statistics" },
      { zh: "Image Segmentation", en: "Image Segmentation" },
    ],
    contribution: {
      zh: "用下游分割来检验合成质量指标。",
      en: "Uses downstream segmentation to test synthesis-quality metrics.",
    },
    did: {
      zh: [
        "搭建可复现的 BraTS 评估流程：用 2.5D residual U-Net 做 T1ce 合成，再用独立下游模型分割 WT、TC、ET。",
        "在 125 名留出患者上评估 30 个 T1ce 合成 checkpoint，比较分区图像相似度指标（PSNR、SSIM）与下游分割表现。",
        "发现图像相似度与下游分割存在分区差异。",
        "分析失败案例，看肿瘤大小、形态与亚区组成如何导致图像相似度与分割表现不一致。",
      ],
      en: [
        "Developed a reproducible BraTS evaluation pipeline integrating a 2.5D residual U-Net for T1ce synthesis with a separate downstream model for WT, TC, and ET segmentation.",
        "Evaluated 30 T1ce synthesis checkpoints on 125 held-out patients, comparing regional image similarity metrics (PSNR and SSIM) with downstream segmentation performance.",
        "Identified region-specific divergence between image similarity and downstream segmentation.",
        "Analyzed failure cases to examine how tumor size, morphology and sub-region composition contributed to disagreement between image similarity and segmentation performance.",
      ],
    },
    cta: "research",
    href: "/docs/writing-sample/Writing_Sample-MRI_Synthesis_Quality_Metrics_and_Downstream_Segmentation-CUI_Congwen.pdf",
    pdfLabel: {
      zh: "阅读研究摘要",
      en: "Read the abstract",
    },
  },
  "isp-online-shopping": {
    id: "isp-online-shopping",
    cover: "/hello/isp-cover-light.webp",
    coverAlt: {
      zh: "线上购物系统架构图与实体关系图",
      en: "Online shopping system architecture beside the entity-relationship diagram",
    },
    title: {
      zh: "信息系统项目",
      en: "Information System Project",
    },
    category: {
      zh: "课程项目",
      en: "Coursework",
    },
    meta: {
      zh: "项目经理 · 带队 · 2026.01—2026.05",
      en: "Project Manager · Team lead · Jan–May 2026",
    },
    period: {
      zh: "2026.01—2026.05",
      en: "Jan–May 2026",
    },
    role: {
      zh: "项目经理 · 带队",
      en: "Project Manager · Team lead",
    },
    summary: {
      zh: "负责购物系统的规划与架构。",
      en: "Planning and architecture for an online shopping system.",
    },
    skills: [
      { zh: "规划", en: "Planning" },
      { zh: "架构", en: "Architecture" },
    ],
    contribution: {
      zh: "负责规划、需求到架构的文档。",
      en: "Wrote the planning, requirements, and architecture docs.",
    },
    did: {
      zh: [
        "负责线上购物系统的项目规划、任务分配与进度跟踪，协调组内分工并与导师沟通。",
        "做需求分析，用 C4 模型、数据库建模与动态交互模型设计系统架构。",
        "规划并执行单元测试与集成测试，含负向用例与客户端-服务器交互验证，并在开发全程维护文档。",
      ],
      en: [
        "Led project planning, task allocation and progress tracking for a fully functional online shopping system, coordinating team responsibilities and communication with the mentor.",
        "Performed requirements analysis and designed the system architecture using the C4 model, database modeling, and dynamic interaction models.",
        "Planned and executed unit and integration testing, including negative test cases and client-server interaction validation, while maintaining system documentation throughout development.",
      ],
    },
    cta: "explore",
    href: "/docs/writing-sample/COMP3114_Information_System_Project_Design_CUI_Congwen.pdf",
    pdfLabel: {
      zh: "查看系统设计摘录",
      en: "Open the design excerpt",
    },
  },
  "beenthere-notes": {
    id: "beenthere-notes",
    cover: "/hello/beenthere-home-full.png",
    thumb: "/hello/beenthere-home-full.png",
    thumbPosition: "top",
    hideDetailCover: true,
    coverAlt: {
      zh: "BeenThere Notes 知识共享网站首页",
      en: "BeenThere Notes knowledge-sharing website home page",
    },
    title: {
      zh: "BeenThere Notes",
      en: "BeenThere Notes",
    },
    category: {
      zh: "知识共享网站",
      en: "Knowledge sharing",
    },
    meta: {
      zh: "独立运营 · 持续更新",
      en: "Independent project · Ongoing",
    },
    period: {
      zh: "持续运营",
      en: "Ongoing",
    },
    summary: {
      zh: "按年级、学期和课程整理计算机科学学习笔记与申请经验，帮助后来者更快找到实用信息。",
      en: "A maintained knowledge-sharing site built around my own computer-science class notes, application experience, and practical advice.",
    },
    skills: [
      { zh: "内容架构", en: "Content architecture" },
      { zh: "网站运营", en: "Site maintenance" },
    ],
    contribution: {
      zh: "独立设计内容结构并持续维护网站。",
      en: "Designed the information structure and continue to maintain the site independently.",
    },
    did: {
      zh: [
        "把我自己的课程笔记按年级、学期与课程组织，让访客可以从自己的学习阶段开始浏览。",
        "整理计算机科学课程资料、考试笔记与实用建议，并提供申请相关内容。",
        "持续维护中英文页面，并通过网站收集反馈与贡献。",
      ],
      en: [
        "Organised my own class notes by year, semester, and course so visitors can start from their current stage.",
        "Collected course notes, exam preparation, application guidance, and practical advice in one place.",
        "Published short course and application walkthrough videos, and keep an email open for questions from junior students.",
        "Maintain the bilingual site over time and invite feedback and contributions from readers.",
      ],
    },
    cta: "explore",
    previewImages: [
      {
        src: "/hello/beenthere-home-full.png",
        alt: { zh: "BeenThere Notes 网站首页预览", en: "BeenThere Notes home page preview" },
      },
      {
        src: "/hello/beenthere-walkthrough.png",
        alt: { zh: "BeenThere Notes 课程介绍视频页面预览", en: "BeenThere Notes course walkthrough preview" },
      },
      {
        src: "/hello/beenthere-notes-full.png",
        alt: { zh: "BeenThere Notes 课程笔记页预览", en: "BeenThere Notes course notes page preview" },
      },
      {
        src: "/hello/beenthere-application.png",
        alt: { zh: "BeenThere Notes 申请页面预览", en: "BeenThere Notes application page preview" },
      },
    ],
    externalUrl: {
      zh: "https://beenthere-note.netlify.app/zh/",
      en: "https://beenthere-note.netlify.app/en/",
    },
    externalLabel: {
      zh: "打开知识共享网站",
      en: "Visit BeenThere Notes",
    },
  },
};

export const HELLO_ABOUT = {
  photo: "/hello/about-cropped.webp?v=4",
  photoAlt: {
    zh: "崔藂文站在窗边，窗外是湖和山",
    en: "CUI Congwen standing by a window looking out to a lake and mountains",
  },
  body: {
    zh: "你好呀！我是 Evelyn，也叫崔藂文，在澳门理工大学读计算学本科。我喜欢把好奇心变成可以动手做的项目，也习惯带着同理心与数据看问题。从 AI Agent、医学影像到无障碍交互和疲劳感知，我一直关注人如何与智能系统一起做决定。",
    en: "Hello! I’m Evelyn, also known as Congwen CUI, a Computing student at Macao Polytechnic University. I turn curiosity into projects and approach problems with empathy and an eye for data. Across AI agents, medical imaging, accessibility, and fatigue sensing, I explore how people and intelligent systems make decisions together.",
  },
  lookingFor: {
    zh: "这些经历让我看到：人的需求、数据证据与系统限制，并不总指向同一个答案。我希望继续学习 Human-Centered AI，做出理解人的处境、支持自主选择，也值得信任的系统。目前正在申请相关硕士项目。",
    en: "These experiences have shown me that human needs, evidence, and system constraints do not always point in the same direction. I’m applying for a master’s to pursue Human-Centered AI and build trustworthy systems that understand people’s circumstances and support their choices.",
  },
};

export const HELLO_COPY = {
  zh: {
    langZh: "中文",
    langEn: "EN",
    langSwitch: "界面语言",
    resume: "查看简历",
    contact: "LinkedIn",
    wechat: "复制微信号",
    wechatCopied: "微信号已复制，打开微信 → 添加朋友",
    wechatCopyFailed: "复制失败，请再试一次",
    linkedin: "LinkedIn",
    email: "邮箱",
    github: "GitHub",
    website: "个人网站",
    visual: "图像作品集",
    openVisual: "查看图像作品集",
    front: "精选作品",
    communityTitle: "社区与持续项目",
    communityLead: "一些持续维护、面向他人提供帮助的项目。",
    back: "返回",
    visualLoading: "正在载入…",
    featured: "精选作品",
    watch: "观看短片",
    viewProject: "查看项目",
    playDemo: "观看演示",
    readResearch: "查看研究摘要",
    pdfLoading: "正在打开…",
    pdfError: "预览打不开。请下载后再打开。",
    playVideo: "播放",
    more: "更多作品",
    moreLead: "其余项目在完整作品集里。",
    moreCta: "打开完整作品集",
    details: "详情",
    whatIDid: "我做了什么",
    about: "关于我",
    fullSite: "访问完整个人网站",
    scrollAbout: "关于我与联系",
    contactTitle: "联系与分享",
    downloadResume: "下载",
    otherResume: "英文简历",
    zhResume: "中文简历",
    enResume: "英文简历",
    share: "分享此页",
    copied: "链接已复制",
    copyFailed: "复制失败，请手动复制地址栏链接",
    shareTitle: "崔藂文 · Evelyn",
    resumeTitle: "简历",
    resumeFallback: "当前为英文简历",
    close: "关闭",
    openPdf: "打开文件",
    videoSummary: "影片概要",
    scrollSelected: "看精选作品",
  },
  en: {
    langZh: "中文",
    langEn: "EN",
    langSwitch: "Language",
    resume: "View resume",
    contact: "LinkedIn",
    wechat: "Copy WeChat ID",
    wechatCopied: "WeChat ID copied. Open WeChat → Add friends",
    wechatCopyFailed: "Could not copy. Please try again.",
    linkedin: "LinkedIn",
    email: "Email",
    github: "GitHub",
    website: "Website",
    visual: "Visual portfolio",
    openVisual: "View visual portfolio",
    front: "Selected work",
    communityTitle: "Community & Ongoing",
    communityLead: "Projects I keep running to share what I have learned with others.",
    back: "Back",
    visualLoading: "Loading…",
    featured: "Selected work",
    watch: "Watch film",
    viewProject: "Explore project",
    playDemo: "Watch demo",
    readResearch: "Read the abstract",
    pdfLoading: "Opening…",
    pdfError: "Preview could not load. Download it instead.",
    playVideo: "Play",
    more: "More work",
    moreLead: "The rest of the work lives on the full site.",
    moreCta: "Open the full portfolio",
    details: "Details",
    whatIDid: "What I did",
    about: "About",
    fullSite: "Open the full site",
    scrollAbout: "About & contact",
    contactTitle: "Contact & share",
    downloadResume: "Download",
    otherResume: "中文简历",
    zhResume: "中文简历",
    enResume: "English resume",
    share: "Share",
    copied: "Link copied",
    copyFailed: "Could not copy. Please copy the URL from the address bar.",
    shareTitle: "CUI Congwen · Evelyn",
    resumeTitle: "Resume",
    resumeFallback: "English resume",
    close: "Close",
    openPdf: "Open file",
    videoSummary: "Synopsis",
    scrollSelected: "Selected work",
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

export function getSelectedProjects() {
  return HELLO_SELECTED_IDS.map((id) => HELLO_PROJECTS[id]).filter(Boolean);
}

export function getFrontProjects() {
  return getSelectedProjects();
}

export function getFeaturedProject() {
  return HELLO_FEATURED_ID ? HELLO_PROJECTS[HELLO_FEATURED_ID] ?? null : null;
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

function isHttpOrWeixinUrl(value) {
  return /^(https?:|weixin:)/i.test(String(value || "").trim());
}

/** 微信尚未单独成号时，用站点已公开的手机号，方便微信「按手机号添加」。 */
export function getWechatCopyValue() {
  const wechat = String(HELLO_LINKS.wechat || "").trim();
  if (wechat && !isHttpOrWeixinUrl(wechat)) return wechat;
  const tel = String(HELLO_LINKS.phoneTel || "").replace(/\s+/g, "");
  if (tel.startsWith("+86")) return tel.slice(3);
  if (tel) return tel.replace(/^\+/, "");
  return String(HELLO_LINKS.phone || "").replace(/\s+/g, "") || HELLO_LINKS.email || "";
}

export function getConnectAction(lang) {
  const copy = HELLO_COPY[lang] ?? HELLO_COPY.en;
  const wechat = String(HELLO_LINKS.wechat || "").trim();
  const preferWechat = lang === "zh" || Boolean(wechat);

  if (preferWechat) {
    if (isHttpOrWeixinUrl(wechat)) {
      return {
        id: "wechat",
        href: wechat,
        label: copy.wechat,
        external: true,
      };
    }
    const copyValue = getWechatCopyValue();
    if (copyValue) {
      return {
        id: "wechat",
        href: null,
        copyValue,
        label: copy.wechat,
        copied: copy.wechatCopied,
        copyFailed: copy.wechatCopyFailed,
        external: false,
      };
    }
  }

  if (HELLO_LINKS.linkedin) {
    return {
      id: "linkedin",
      href: HELLO_LINKS.linkedin,
      label: copy.linkedin,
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
    need: "头像路径；当前为 /hello/portrait-outdoors.jpg",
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
