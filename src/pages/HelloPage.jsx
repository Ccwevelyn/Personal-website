import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { HelloVisualReader } from "../components/HelloVisualReader";
import {
  HELLO_ABOUT,
  HELLO_COPY,
  HELLO_LINKS,
  HELLO_OG,
  HELLO_PROFILE,
  HELLO_VISUAL_PORTFOLIO,
  getConnectAction,
  getFeaturedProject,
  getMoreProjects,
  getOtherResume,
  getPrimaryActions,
  getResumeForLang,
  getVisibleSocials,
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

function HelloVideo({ project, lang, copy, active, onPlay }) {
  const videoRef = useRef(null);
  const title = helloText(project.title, lang);
  const coverAlt = helloText(project.coverAlt, lang) || title;

  function handlePlay() {
    onPlay();
    const node = videoRef.current;
    if (!node || !project.video) return;
    if (!node.getAttribute("src")) node.src = project.video;
    const play = node.play();
    if (play && typeof play.catch === "function") play.catch(() => {});
  }

  if (!project.video) {
    return project.cover ? (
      <div className="hello-cover">
        <img src={project.cover} alt={coverAlt} width={1280} height={720} />
      </div>
    ) : null;
  }

  return (
    <>
      <div className="hello-video-frame" id="hello-video">
        <video
          ref={videoRef}
          poster={project.cover}
          controls={active}
          playsInline
          preload="none"
        >
          {copy.playVideo}
        </video>
        {!active ? (
          <button
            type="button"
            className="hello-cover hello-cover-overlay"
            onClick={handlePlay}
            aria-label={`${copy.playVideo}：${title}`}
          >
            {project.cover ? (
              <img src={project.cover} alt="" width={1280} height={720} />
            ) : null}
            <span className="hello-play">
              <PlayIcon />
            </span>
          </button>
        ) : null}
      </div>
    </>
  );
}

function ResumeModal({ resume, otherResume, copy, onClose }) {
  const titleId = useId();

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  if (!resume) return null;

  return (
    <div className="hello-modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="hello-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="hello-modal-bar">
          <p id={titleId}>
            {copy.resumeTitle}
            {resume.fallback ? ` · ${copy.resumeFallback}` : ""}
          </p>
          <div>
            <a href={resume.href} download>
              {copy.downloadResume}
            </a>
            {otherResume ? (
              <a href={otherResume.href} download>
                {copy.otherResume}
              </a>
            ) : null}
            <a href={resume.href} target="_blank" rel="noreferrer">
              {copy.openPdf}
            </a>
            <button type="button" onClick={onClose}>
              {copy.close}
            </button>
          </div>
        </div>
        <iframe title={copy.resumeTitle} src={resume.href} />
      </div>
    </div>
  );
}

export function HelloPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [lang, setLang] = useState(() => currentLangFrom(searchParams));
  const [resumeOpen, setResumeOpen] = useState(false);
  const [visualOpen, setVisualOpen] = useState(false);
  const [shareNote, setShareNote] = useState("");
  const [videoActive, setVideoActive] = useState(false);
  const copy = HELLO_COPY[lang] ?? HELLO_COPY.en;
  const featured = getFeaturedProject();
  const more = getMoreProjects();
  const resume = getResumeForLang(lang);
  const otherResume = getOtherResume(lang);
  const actions = getPrimaryActions();
  const connect = getConnectAction(lang);
  const socials = getVisibleSocials(lang).filter(
    (item) => item.id !== "website" && item.id !== connect?.id,
  );

  useEffect(() => {
    setLang(currentLangFrom(searchParams));
  }, [searchParams]);

  useEffect(() => {
    const previousTitle = document.title;
    const previousLang = document.documentElement.lang;
    const name = helloText(HELLO_PROFILE.displayName, lang);
    const headline = helloText(HELLO_PROFILE.headline, lang);
    const greeting = helloText(HELLO_PROFILE.greeting, lang);
    const title = `${name} · ${headline}`;
    const description = `${greeting} ${headline}`;

    document.title = title;
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : "en";
    setMeta("name", "description", description);
    setMeta("name", "theme-color", "#f3eee5");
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
    try {
      localStorage.setItem("hello-lang", next);
    } catch {
      /* ignore */
    }
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set("lang", next);
    setSearchParams(nextParams, { replace: true });
  }

  function playFeatured() {
    setVideoActive(true);
    const video = document.querySelector("#hello-video video");
    if (video && featured?.video) {
      if (!video.getAttribute("src")) video.src = featured.video;
      const play = video.play();
      if (play && typeof play.catch === "function") play.catch(() => {});
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("hello-video")?.scrollIntoView({
      block: "nearest",
      behavior: reduce ? "auto" : "smooth",
    });
  }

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

  return (
    <main className="hello-page">
      <header className="hello-top">
        <div className="hello-emblem">
          <img src={HELLO_PROFILE.emblem} alt={helloText(HELLO_PROFILE.emblemAlt, lang)} />
        </div>
        <div className="hello-lang" role="group" aria-label={copy.langSwitch}>
          <button type="button" aria-pressed={lang === "zh"} onClick={() => switchLang("zh")}>
            {copy.langZh}
          </button>
          <button type="button" aria-pressed={lang === "en"} onClick={() => switchLang("en")}>
            {copy.langEn}
          </button>
        </div>
      </header>

      <section
        className="hello-identity"
        id="hello-identity"
        aria-label={helloText(HELLO_PROFILE.displayName, lang)}
      >
        <img
          className="hello-avatar"
          src={HELLO_PROFILE.avatar}
          alt={helloText(HELLO_PROFILE.avatarAlt, lang)}
          width={104}
          height={104}
        />
        <div>
          <h1>{helloText(HELLO_PROFILE.displayName, lang)}</h1>
          <p className="hello-headline">{helloText(HELLO_PROFILE.headline, lang)}</p>
        </div>
        <p className="hello-greeting">{helloText(HELLO_PROFILE.greeting, lang)}</p>
      </section>

      <div className="hello-actions">
        {actions.map((action, index) => {
          const variant = index === 0 ? "hello-btn-primary" : "hello-btn-secondary";
          if (action === "resume" && resume) {
            return (
              <button
                key="resume"
                type="button"
                className={`hello-btn ${variant}`}
                onClick={() => setResumeOpen(true)}
              >
                {copy.resume}
              </button>
            );
          }
          if (action === "contact" && connect) {
            return (
              <a
                key="contact"
                className={`hello-btn ${variant}`}
                href={connect.href}
                {...(connect.external ? { target: "_blank", rel: "noreferrer" } : {})}
              >
                {connect.label}
              </a>
            );
          }
          return null;
        })}
      </div>

      {socials.length > 0 ? (
        <nav className="hello-secondary" aria-label={copy.contactTitle}>
          {socials.map((item) => (
            <a
              key={item.id}
              href={item.href}
              {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}
            >
              {item.id === "email" ? HELLO_LINKS.email : item.label}
            </a>
          ))}
        </nav>
      ) : null}

      {HELLO_VISUAL_PORTFOLIO?.href ? (
        <section className="hello-section" aria-labelledby="hello-visual-title">
          <p className="hello-kicker" id="hello-visual-title">
            {copy.visual}
          </p>
          <button type="button" className="hello-work" onClick={openVisual}>
            {HELLO_VISUAL_PORTFOLIO.cover ? (
              <img
                className="hello-work-cover-top"
                src={HELLO_VISUAL_PORTFOLIO.cover}
                alt={helloText(HELLO_VISUAL_PORTFOLIO.coverAlt, lang)}
                width={172}
                height={172}
              />
            ) : (
              <span aria-hidden="true" />
            )}
            <div className="hello-work-body">
              <h3>{helloText(HELLO_VISUAL_PORTFOLIO.title, lang)}</h3>
              <p>{helloText(HELLO_VISUAL_PORTFOLIO.summary, lang)}</p>
              <p className="hello-work-go">{copy.openVisual}</p>
            </div>
          </button>
        </section>
      ) : null}

      {featured ? (
        <section className="hello-section" aria-labelledby="hello-featured-title">
          <p className="hello-kicker" id="hello-featured-title">
            {copy.featured}
          </p>
          <article className="hello-featured">
            <HelloVideo
              project={featured}
              lang={lang}
              copy={copy}
              active={videoActive}
              onPlay={playFeatured}
            />
            <div className="hello-featured-body">
              <h2>{helloText(featured.title, lang)}</h2>
              <p>{helloText(featured.summary, lang)}</p>
              {featured.contribution ? (
                <p className="hello-contribution">{helloText(featured.contribution, lang)}</p>
              ) : null}
              {helloText(featured.caption, lang) ? (
                <p className="hello-caption">
                  <span className="hello-kicker">{copy.videoSummary}</span>
                  {helloText(featured.caption, lang)}
                </p>
              ) : null}
              <div className="hello-featured-actions">
                {featured.video && !videoActive ? (
                  <button type="button" className="hello-btn hello-btn-primary" onClick={playFeatured}>
                    {copy.watch}
                  </button>
                ) : null}
                {featured.href ? (
                  <Link className="hello-btn-ghost" to={featured.href}>
                    {copy.viewProject}
                  </Link>
                ) : null}
              </div>
            </div>
          </article>
        </section>
      ) : null}

      {more.length > 0 ? (
        <section className="hello-section" aria-labelledby="hello-more-title">
          <p className="hello-kicker" id="hello-more-title">
            {copy.more}
          </p>
          <div className="hello-works">
            {more.map((project) => {
              const body = (
                <>
                  {project.cover ? (
                    <img
                      src={project.cover}
                      alt={helloText(project.coverAlt, lang)}
                      width={172}
                      height={172}
                      loading="lazy"
                    />
                  ) : (
                    <span aria-hidden="true" />
                  )}
                  <div className="hello-work-body">
                    <h3>{helloText(project.title, lang)}</h3>
                    <p>{helloText(project.summary, lang)}</p>
                    <p className="hello-work-go">{copy.details}</p>
                  </div>
                </>
              );
              if (project.openFile) {
                return (
                  <a
                    key={project.id}
                    className="hello-work"
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {body}
                  </a>
                );
              }
              return (
                <Link key={project.id} className="hello-work" to={project.href}>
                  {body}
                </Link>
              );
            })}
          </div>
        </section>
      ) : null}

      <section className="hello-section hello-about" aria-labelledby="hello-about-title">
        <p className="hello-kicker" id="hello-about-title">
          {copy.about}
        </p>
        <p>{helloText(HELLO_ABOUT.body, lang)}</p>
        <p>{helloText(HELLO_ABOUT.lookingFor, lang)}</p>
        <p>
          <Link className="hello-btn-ghost hello-fullsite" to="/">
            {copy.fullSite}
          </Link>
        </p>
      </section>

      <footer className="hello-foot">
        <button type="button" onClick={sharePage}>
          {copy.share}
        </button>
        <p className="hello-share-note" aria-live="polite">
          {shareNote}
        </p>
      </footer>

      {resumeOpen ? (
        <ResumeModal
          resume={resume}
          otherResume={otherResume}
          copy={copy}
          onClose={() => setResumeOpen(false)}
        />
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
