import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { HelloPdfViewer } from "../components/HelloPdfViewer";
import { HelloVisualReader } from "../components/HelloVisualReader";
import GhostFibers from "../components/GhostFibers";
import {
  HELLO_ABOUT,
  HELLO_COPY,
  HELLO_LINKS,
  HELLO_OG,
  HELLO_PROFILE,
  HELLO_COMMUNITY_IDS,
  HELLO_PROJECTS,
  HELLO_VISUAL_PORTFOLIO,
  HELLO_RESUME,
  HELLO_RESUME_FILENAME,
  getResumeForLang,
  getSelectedProjects,
  getVisibleSocials,
  getWechatCopyValue,
  helloPageUrl,
  helloText,
} from "../data/helloCard";
import "../styles/hello.css";

function currentLangFrom(searchParams) {
  const query = searchParams.get("lang");
  if (query === "zh" || query === "en") return query;
  try {
    const stored = localStorage.getItem("hello-lang");
    if (stored === "zh" || stored === "en") return stored;
  } catch {
    /* ignore */
  }
  const nav = typeof navigator !== "undefined" ? navigator.language : "en";
  return nav.toLowerCase().startsWith("zh") ? "zh" : "en";
}

function AboutText({ text }) {
  const keywords = /(?:Human-Centered AI|Congwen CUI|Evelyn|Computing|AI agents|medical imaging|accessibility|fatigue sensing|empathy|data|trustworthy systems|澳门理工大学|计算学|同理心|数据证据|AI Agent|医学影像|无障碍交互|疲劳感知|支持自主选择|值得信任)/g;
  const fragments = [];
  let offset = 0;
  for (const match of text.matchAll(keywords)) {
    fragments.push(text.slice(offset, match.index));
    fragments.push(<strong key={match.index}>{match[0]}</strong>);
    offset = match.index + match[0].length;
  }
  fragments.push(text.slice(offset));
  return fragments;
}

function setMeta(attr, key, content) {
  if (!content) return;
  let node = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!node) {
    node = document.createElement("meta");
    node.setAttribute(attr, key);
    document.head.appendChild(node);
  }
  node.setAttribute("content", content);
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M8.25 6.75v10.5L18 12 8.25 6.75Z" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6 9.5 12 15.5 18 9.5"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        d="M6.5 6.5 17.5 17.5M17.5 6.5 6.5 17.5"
      />
    </svg>
  );
}

function HelloVideo({ project, copy }) {
  const videoRef = useRef(null);
  const frameId = `hello-video-${project.id}`;

  useEffect(() => {
    const node = videoRef.current;
    if (!node || !project.video) return undefined;
    if (!node.getAttribute("src")) node.src = project.video;
    return () => node.pause();
  }, [project.video]);

  return (
    <div className="hello-video-frame" id={frameId}>
      <video ref={videoRef} poster={project.cover} controls playsInline preload="none">
        {copy.playVideo}
      </video>
    </div>
  );
}

function projectMeta(project, lang) {
  const meta = helloText(project.meta, lang);
  if (meta) return meta;
  return [helloText(project.category, lang), helloText(project.period, lang)].filter(Boolean).join(" · ");
}

function HelloProjectCard({ project, lang, onOpen }) {
  const title = helloText(project.title, lang);
  const meta = helloText(project.period, lang) || projectMeta(project, lang);
  const summary = helloText(project.summary, lang);
  const hasVideo = Boolean(project.video);

  return (
    <article className="hello-project">
      <button type="button" className="hello-project-hit" onClick={() => onOpen(project)}>
        <div className="hello-project-row">
          {project.cover ? (
            <div className={`hello-thumb${project.thumb ? " is-fill" : ""}${project.thumbPosition ? " hello-thumb-top" : ""}${project.thumbImages?.length ? " hello-thumb-stack" : ""}`}>
              {project.thumbImages?.length ? (
                <div className="hello-thumb-stack-images">
                  {project.thumbImages.map((source, index) => <img key={source} src={source} alt={index === 0 ? helloText(project.coverAlt, lang) : ""} loading="lazy" decoding="async" />)}
                </div>
              ) : <img
                src={project.thumb || project.cover}
                alt={helloText(project.coverAlt, lang)}
                width={640}
                height={400}
                loading="lazy"
                decoding="async"
              />}
              {hasVideo ? (
                <span className="hello-play">
                  <PlayIcon />
                </span>
              ) : null}
            </div>
          ) : null}
          <div className="hello-project-body">
            <p className="hello-lens">{helloText(project.category, lang)}</p>
            <h2>{title}</h2>
            {meta ? <p className="hello-meta">{meta}</p> : null}
            {summary ? <p className="hello-summary">{summary}</p> : null}
            {project.skills?.length ? (
              <ul className="hello-chips" aria-label={lang === "zh" ? "相关技能" : "Skills"}>
                {project.skills.map((skill) => (
                  <li key={helloText(skill, lang)}>{helloText(skill, lang)}</li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </button>
    </article>
  );
}

function useLockBody(onClose) {
  useEffect(() => {
    const html = document.documentElement;
    const previousHtml = html.style.overflow;
    const previousBody = document.body.style.overflow;
    html.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    html.classList.add("hello-locked");
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = previousHtml;
      document.body.style.overflow = previousBody;
      html.classList.remove("hello-locked");
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);
}

function HelloFileModal({ file, copy, onClose }) {
  const titleId = useId();
  const [resumeLang, setResumeLang] = useState(file?.resumeLang || "en");
  useLockBody(onClose);

  if (!file?.href && !file?.switchable) return null;

  const switchable = Boolean(file.switchable);
  const href = switchable ? HELLO_RESUME[resumeLang] || file.href : file.href;
  const filename = switchable ? HELLO_RESUME_FILENAME[resumeLang] : undefined;
  const nextLang = resumeLang === "zh" ? "en" : "zh";
  const canSwitch = switchable && Boolean(HELLO_RESUME[nextLang]);

  return (
    <div className="hello-modal-backdrop hello-modal-backdrop-solid" onClick={onClose} role="presentation">
      <div
        className="hello-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="hello-modal-bar">
          <p id={titleId}>{file.title}</p>
          <div className="hello-modal-actions">
            <a href={href} download={filename || true}>
              {copy.downloadResume}
            </a>
            {canSwitch ? (
              <button type="button" onClick={() => setResumeLang(nextLang)}>
                {nextLang === "zh" ? copy.zhResume : copy.enResume}
              </button>
            ) : null}
            <button type="button" className="hello-modal-close" onClick={onClose} aria-label={copy.close}>
              <CloseIcon />
            </button>
          </div>
        </div>
        <HelloPdfViewer href={href} copy={copy} />
      </div>
    </div>
  );
}

function HelloProjectSheet({ project, lang, copy, onClose, onOpenPdf }) {
  const titleId = useId();
  useLockBody(onClose);
  if (!project) return null;

  const title = helloText(project.title, lang);
  const meta = helloText(project.period, lang) || projectMeta(project, lang);
  const did = Array.isArray(project.did?.[lang])
    ? project.did[lang]
    : Array.isArray(project.did?.en)
      ? project.did.en
      : [];
  const caption = helloText(project.caption, lang);

  return (
    <div className="hello-modal-backdrop hello-modal-backdrop-solid" onClick={onClose} role="presentation">
      <div
        className="hello-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="hello-modal-bar">
          <p id={titleId}>{title}</p>
          <div className="hello-modal-actions">
            <button type="button" className="hello-modal-close" onClick={onClose} aria-label={copy.close}>
              <CloseIcon />
            </button>
          </div>
        </div>
        <div className="hello-sheet-body">
          {project.video ? <HelloVideo project={project} copy={copy} /> : null}
          {!project.video && project.cover && !project.hideDetailCover ? (
            <div className="hello-sheet-cover">
              <img src={project.cover} alt={helloText(project.coverAlt, lang)} />
            </div>
          ) : null}
          {project.previewImages?.length ? (
            <div className="hello-sheet-gallery" aria-label={lang === "zh" ? "项目预览图" : "Project previews"}>
              {project.previewImages.map((image) => (
                <img key={image.src} src={image.src} alt={helloText(image.alt, lang)} loading="lazy" />
              ))}
            </div>
          ) : null}
          <p className="hello-lens">{helloText(project.category, lang)}</p>
          <h2>{title}</h2>
          {meta ? <p className="hello-meta">{meta}</p> : null}
          {helloText(project.summary, lang) ? (
            <p className="hello-sheet-summary">{helloText(project.summary, lang)}</p>
          ) : null}
          {did.length > 0 ? (
            <section className="hello-did" aria-labelledby={`${titleId}-did`}>
              <h3 id={`${titleId}-did`}>{copy.whatIDid}</h3>
              <ul>
                {did.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ) : null}
          {caption ? <p className="hello-sheet-caption">{caption}</p> : null}
          {project.externalUrl ? (
            <a
              className="hello-sheet-pdf hello-sheet-external"
              href={helloText(project.externalUrl, lang)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {helloText(project.externalLabel, lang)}
            </a>
          ) : null}
          {project.href && project.pdfLabel ? (
            <button type="button" className="hello-sheet-pdf" onClick={() => onOpenPdf(project)}>
              {helloText(project.pdfLabel, lang)}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function ResumeButton({ className, copy, resume, onOpen }) {
  if (!resume) return null;
  return (
    <button
      type="button"
      className={className}
      onClick={() =>
        onOpen({
          href: resume.href,
          title: copy.resumeTitle,
          resumeLang: resume.lang,
          switchable: true,
        })
      }
    >
      {copy.resume}
    </button>
  );
}

function ScrollArrow({ label, onClick }) {
  return (
    <button type="button" className="hello-down" onClick={onClick}>
      <ChevronDownIcon />
      <span>{label}</span>
    </button>
  );
}

export function HelloPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [lang, setLang] = useState(() => currentLangFrom(searchParams));
  const [fileViewer, setFileViewer] = useState(null);
  const [openProject, setOpenProject] = useState(null);
  const [visualOpen, setVisualOpen] = useState(false);
  const [shareNote, setShareNote] = useState("");
  const [connectNote, setConnectNote] = useState("");
  const connectNoteTimer = useRef(null);
  const copy = HELLO_COPY[lang] ?? HELLO_COPY.en;
  const selected = getSelectedProjects();
  const community = HELLO_COMMUNITY_IDS.map((id) => HELLO_PROJECTS[id]).filter(Boolean);
  const resume = getResumeForLang(lang);
  const wechatValue = getWechatCopyValue();
  const socials = getVisibleSocials(lang).filter((item) => item.id !== "website" && item.id !== "linkedin");

  useEffect(() => {
    setLang(currentLangFrom(searchParams));
  }, [searchParams]);

  useEffect(() => {
    const previousTitle = document.title;
    const previousLang = document.documentElement.lang;
    const name = helloText(HELLO_PROFILE.displayName, lang);
    const headline = helloText(HELLO_PROFILE.headline, lang);
    const focus = helloText(HELLO_PROFILE.focus, lang);
    const greeting = helloText(HELLO_PROFILE.greeting, lang);
    const title = `${name} · ${headline}`;
    const description = [greeting, headline, focus].filter(Boolean).join(" ");

    document.title = title;
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : "en";
    setMeta("name", "description", description);
    setMeta("name", "theme-color", "#fafafa");
    setMeta("property", "og:title", name);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", helloPageUrl());
    setMeta("property", "og:image", HELLO_OG.image);
    setMeta("property", "og:type", "profile");
    setMeta("name", "twitter:card", "summary");
    setMeta("name", "twitter:title", name);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", HELLO_OG.image);

    return () => {
      document.title = previousTitle;
      document.documentElement.lang = previousLang || "en";
      setMeta("name", "theme-color", "#07070d");
    };
  }, [lang]);

  function switchLang(next) {
    setLang(next);
    setShareNote("");
    setConnectNote("");
    try {
      localStorage.setItem("hello-lang", next);
    } catch {
      /* ignore */
    }
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set("lang", next);
    setSearchParams(nextParams, { replace: true });
  }

  async function copyWechat() {
    if (!wechatValue) return;
    window.clearTimeout(connectNoteTimer.current);
    try {
      await navigator.clipboard.writeText(wechatValue);
      setConnectNote(copy.wechatCopied);
    } catch {
      setConnectNote(copy.wechatCopyFailed);
    }
    connectNoteTimer.current = window.setTimeout(() => setConnectNote(""), 4200);
  }

  useEffect(() => () => window.clearTimeout(connectNoteTimer.current), []);

  async function sharePage() {
    const url = helloPageUrl();
    const title = helloText(HELLO_PROFILE.displayName, lang);
    const text = helloText(HELLO_PROFILE.headline, lang);
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title, text, url });
        return;
      } catch (error) {
        if (error?.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setShareNote(copy.copied);
    } catch {
      setShareNote(copy.copyFailed);
    }
  }

  const closeVisual = useCallback(() => {
    if (window.history.state?.helloVisual) {
      window.history.back();
      return;
    }
    setVisualOpen(false);
  }, []);

  function openVisual() {
    setVisualOpen(true);
    if (!window.history.state?.helloVisual) {
      window.history.pushState({ helloVisual: true }, "");
    }
  }

  useEffect(() => {
    const onPop = () => setVisualOpen(false);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  function scrollToId(id) {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id)?.scrollIntoView({
      block: "start",
      behavior: reduce ? "auto" : "smooth",
    });
  }

  const displayName = helloText(HELLO_PROFILE.displayName, lang);

  return (
    <main className="hello-page">
      <section className="hello-hero" aria-label={displayName}>
        <div className="hello-fibers" aria-hidden="true">
          <GhostFibers
            glowColor="#8065aa"
            lineColor="#c9bce0"
            secondaryColor="#648894"
            layers={3}
            twist={1.2}
            threads={64}
            fiberStyle="dots"
            depthOfField={0.85}
            hoverEffect="focus"
            intro
            mouseInteraction
            gradient="across"
            waves={1}
            volume={0.7}
            spread={1.25}
            scale={1}
            rotation={18}
            perspective={0.65}
            density={0.65}
            thickness={1}
            tips={0}
            foldGlow={1}
            speed={0.35}
            flow={0.4}
            rollSpeed={0.1}
            focusDepth={0}
            particles={0.25}
            sparkle={0.3}
            glow={0.8}
            brightness={0.8}
            vignette={0.3}
            grain={0.02}
            mouseStrength={0.5}
            pulseOnClick={false}
            lightMode
            dpr={1}
          />
        </div>
        <div className="hello-fibers hello-fibers-echo" aria-hidden="true">
          <GhostFibers
            glowColor="#567a88"
            lineColor="#c1d1d8"
            secondaryColor="#a28abf"
            layers={2}
            threads={28}
            fiberStyle="dots"
            gradient="across"
            rotation={-24}
            twist={0.8}
            spread={1.2}
            density={0.4}
            speed={0.22}
            rollSpeed={0.08}
            particles={0}
            sparkle={0.15}
            brightness={0.65}
            grain={0}
            mouseInteraction={false}
            pulseOnClick={false}
            intro
            lightMode
            dpr={1}
          />
        </div>
        <header className="hello-top">
          <div className="hello-lang" role="group" aria-label={copy.langSwitch}>
            <button type="button" aria-pressed={lang === "zh"} onClick={() => switchLang("zh")}>
              {copy.langZh}
            </button>
            <button type="button" aria-pressed={lang === "en"} onClick={() => switchLang("en")}>
              {copy.langEn}
            </button>
          </div>
        </header>

        <div className="hello-hero-main">
          <p className="hello-greeting">{helloText(HELLO_PROFILE.greeting, lang)}</p>
          <img
            className="hello-portrait"
            src={HELLO_PROFILE.avatar}
            alt={helloText(HELLO_PROFILE.avatarAlt, lang)}
            width={480}
            height={600}
          />
          <div className="hello-identity">
            <h1>{displayName}</h1>
            <p className="hello-headline">{helloText(HELLO_PROFILE.headline, lang)}</p>
            {helloText(HELLO_PROFILE.focus, lang) ? (
              <p className="hello-focus">{helloText(HELLO_PROFILE.focus, lang)}</p>
            ) : null}
          </div>

          <div className="hello-actions">
            {HELLO_LINKS.linkedin ? (
              <a
                className="hello-btn hello-btn-secondary"
                href={HELLO_LINKS.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                {copy.linkedin}
              </a>
            ) : null}
            {wechatValue ? (
              <button type="button" className="hello-btn hello-btn-secondary" onClick={copyWechat}>
                {copy.wechat}
              </button>
            ) : null}
          </div>

          <ResumeButton
            className="hello-btn hello-btn-primary hello-hero-resume"
            copy={copy}
            resume={resume}
            onOpen={setFileViewer}
          />

          {HELLO_VISUAL_PORTFOLIO?.href ? (
            <button type="button" className="hello-btn hello-btn-primary hello-hero-visual" onClick={openVisual}>
              {copy.openVisual}
            </button>
          ) : null}
        </div>

        <p className={`hello-toast${connectNote ? " is-on" : ""}`} aria-live="polite">
          {connectNote}
        </p>

        <ScrollArrow label={copy.scrollSelected} onClick={() => scrollToId("hello-selected")} />
      </section>

      {selected.length > 0 ? (
        <section className="hello-section" id="hello-selected" aria-labelledby="hello-front-title">
          <div className="hello-section-heading">
            <p className="hello-kicker" id="hello-front-title">
              {copy.front}
            </p>
            <span aria-hidden="true">{String(selected.length).padStart(2, "0")}</span>
          </div>
          <div className="hello-projects">
            {selected.map((project) => (
              <HelloProjectCard
                key={project.id}
                project={project}
                lang={lang}
                onOpen={setOpenProject}
              />
            ))}
          </div>
          <div className="hello-more">
            <p className="hello-kicker">{copy.more}</p>
            <p>{copy.moreLead}</p>
            <Link className="hello-btn hello-btn-secondary hello-more-link" to="/portfolio" target="_blank" rel="noopener noreferrer">
              {copy.moreCta}
            </Link>
          </div>
          <ScrollArrow label={copy.scrollAbout} onClick={() => scrollToId("hello-about")} />
        </section>
      ) : null}

      {community.length > 0 ? (
        <section className="hello-section hello-community" id="hello-community" aria-labelledby="hello-community-title">
          <div className="hello-section-heading">
            <p className="hello-kicker" id="hello-community-title">{copy.communityTitle}</p>
            <span aria-hidden="true">{String(community.length).padStart(2, "0")}</span>
          </div>
          <p className="hello-community-lead">{copy.communityLead}</p>
          <div className="hello-projects">
            {community.map((project) => (
              <HelloProjectCard key={project.id} project={project} lang={lang} onOpen={setOpenProject} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="hello-about-block" id="hello-about" aria-labelledby="hello-about-title">
        <h2 className="hello-about-heading" id="hello-about-title">{copy.about}</h2>
        <div className="hello-about-photo-frame">
          <img
            className="hello-about-photo"
            src={HELLO_ABOUT.photo}
            alt={helloText(HELLO_ABOUT.photoAlt, lang)}
            width={1280}
            height={1452}
            loading="lazy"
          />
        </div>
        <div className="hello-about hello-about-introduction">
          <p><AboutText text={helloText(HELLO_ABOUT.body, lang)} /></p>
        </div>
        <div className="hello-about hello-about-continuation">
          <p><AboutText text={helloText(HELLO_ABOUT.lookingFor, lang)} /></p>
        </div>
      </section>

      <footer className="hello-foot">
        <p className="hello-kicker">{copy.contactTitle}</p>
        <nav className="hello-contact" aria-label={copy.contactTitle}>
          {socials.map((item) => (
            <a
              key={item.id}
              href={item.href}
              {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}
            >
              {item.label}
            </a>
          ))}
          <button type="button" onClick={sharePage}>
            {copy.share}
          </button>
          <Link to="/" target="_blank" rel="noopener noreferrer">{lang === "zh" ? "完整个人网站" : "Full website"}</Link>
        </nav>
        <p className="hello-share-note" aria-live="polite">
          {shareNote}
        </p>
      </footer>

      {openProject ? (
        <HelloProjectSheet
          project={openProject}
          lang={lang}
          copy={copy}
          onClose={() => setOpenProject(null)}
          onOpenPdf={(item) => {
            setOpenProject(null);
            setFileViewer({
              href: item.href,
              title: helloText(item.title, lang),
            });
          }}
        />
      ) : null}

      {fileViewer ? (
        <HelloFileModal file={fileViewer} copy={copy} onClose={() => setFileViewer(null)} />
      ) : null}

      <HelloVisualReader
        open={visualOpen}
        onClose={closeVisual}
        copy={copy}
        title={helloText(HELLO_VISUAL_PORTFOLIO.title, lang)}
      />
    </main>
  );
}
