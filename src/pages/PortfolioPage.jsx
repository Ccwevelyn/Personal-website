import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ReadmePreviewModal } from "../components/ReadmePreviewModal";
import { IspModelingPanel } from "../components/IspModelingPanel";
import { IspZoomableImage } from "../components/IspZoomableImage";
import { WordDocumentViewer } from "../components/WordDocumentViewer";
import { ISP_DESIGN_FILE, WritingPdfModal } from "../components/WritingSampleBlock";
import { ISP_MEETING_TODO_JAN13 } from "../data/ispMeetingTodoJan13";
import { ISP_TEAM_QUESTIONS } from "../data/ispTeamQuestions";
import { ISP_WORKBOOK_JAN17 } from "../data/ispWorkbookJan17";
import { NaiveApplicationExplain } from "../components/NaiveApplicationExplain";
import { UntilLaterFolderBrowser } from "../components/UntilLaterFolderBrowser";
import { PROJECT_SECTIONS } from "../data/portfolioProjects";

const ISP_WORKBOOKS = {
  jan17: ISP_WORKBOOK_JAN17,
  "team-questions": ISP_TEAM_QUESTIONS,
  "meeting-todo-jan13": ISP_MEETING_TODO_JAN13,
};

function projectLinks(project, placement = "all") {
  const links =
    Array.isArray(project.links) && project.links.length > 0
      ? project.links
      : project.siteUrl
        ? [{ href: project.siteUrl, label: project.siteLabel ?? project.siteUrl }]
        : [];
  if (placement === "before-screenshot") return links.filter((link) => link.beforeScreenshot);
  if (placement === "header") return links.filter((link) => !link.beforeScreenshot);
  return links;
}

function ProjectLinks({ project, className, placement = "all" }) {
  const links = projectLinks(project, placement);
  if (!links.length) return null;
  return (
    <p className={className}>
      {links.map((link) => (
        <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
          {link.label}
        </a>
      ))}
    </p>
  );
}

function ProjectCover({ project, onOpen }) {
  if (!project.cover) return null;
  const contain = project.coverFit === "contain";
  const top = project.coverPosition === "top";
  return (
    <button
      type="button"
      className={`portfolio-card-cover${contain ? " portfolio-card-cover-contain" : ""}${top ? " portfolio-card-cover-top" : ""}`}
      onClick={() => onOpen(project)}
      aria-label={`Open ${project.title}`}
    >
      <img src={project.cover} alt="" />
      {project.coverPlay ? (
        <span className="portfolio-card-play" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18">
            <path fill="currentColor" d="M8 5.5v13l11-6.5z" />
          </svg>
        </span>
      ) : null}
    </button>
  );
}

function ProjectGrid({ projects, onOpenProject, showIndex = true, firstCardSpan = false }) {
  return (
    <div className={`portfolio-grid${firstCardSpan ? " portfolio-grid-lead-span" : ""}`}>
      {projects.map((project, index) => (
        <article
          key={project.id}
          className={`portfolio-card${project.pending ? " portfolio-card-pending" : ""}${project.isNew ? " portfolio-card-new" : ""}${firstCardSpan && index === 0 ? " portfolio-card-span" : ""}`}
        >
          {project.isNew ? <span className="portfolio-new-ribbon">New</span> : null}
          <ProjectCover project={project} onOpen={onOpenProject} />
          <div className="portfolio-card-body">
            {showIndex ? (
              <p className="portfolio-index">{String(index + 1).padStart(2, "0")}</p>
            ) : null}
            {project.pending ? (
              <p className="portfolio-pending-badge">idea-in-progress</p>
            ) : null}
            <h3>{project.title}</h3>
            {project.titleEn ? (
              <p className="portfolio-title-en">
                <span className="portfolio-title-en-text">{project.titleEn}</span>
                {project.format ? (
                  <span className="portfolio-title-en-format">{project.format}</span>
                ) : null}
              </p>
            ) : null}
            {!project.titleEn || project.role ? (
              <div className="portfolio-meta">
                {!project.titleEn && project.format ? <span>{project.format}</span> : null}
                {project.role ? <span>{project.role}</span> : null}
              </div>
            ) : null}
            <p>{project.summary}</p>
            <ProjectLinks project={project} className="portfolio-card-site" />
            <button
              type="button"
              className="portfolio-open-btn"
              onClick={() => onOpenProject(project)}
            >
              Open Project Detail
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

function ProjectSection({ title, intro, projects, groups, accentClass, collapsible, onOpenProject }) {
  const hasGroups = Array.isArray(groups) && groups.length > 0;
  const grid = hasGroups ? (
    <div className="portfolio-groups">
      {groups.map((group) => (
        <div key={group.title} className={`portfolio-group ${group.accentClass ?? ""}`}>
          <h3 className="portfolio-group-title">{group.title}</h3>
          <ProjectGrid
            projects={group.projects}
            onOpenProject={onOpenProject}
            showIndex={false}
            firstCardSpan={Boolean(group.firstCardSpan)}
          />
        </div>
      ))}
    </div>
  ) : (
    <ProjectGrid projects={projects ?? []} onOpenProject={onOpenProject} />
  );

  if (collapsible) {
    return (
      <section className={`portfolio-block portfolio-block-early ${accentClass}`} aria-label={title}>
        <details>
          <summary>
            <h2>{title}</h2>
            {intro ? <p>{intro}</p> : null}
          </summary>
          {grid}
        </details>
      </section>
    );
  }

  return (
    <section className={`portfolio-block ${accentClass}`} aria-label={title}>
      <div className="portfolio-block-head">
        <h2>{title}</h2>
        {intro ? <p className="portfolio-block-intro">{intro}</p> : null}
      </div>
      {grid}
    </section>
  );
}

function ReadmeLinkButton({ onClick }) {
  return (
    <p className="portfolio-readme-prompt">
      <span>Open</span>
      <button type="button" className="portfolio-readme-btn" onClick={onClick}>
        <span aria-hidden>▣</span>
        README.md
      </button>
      <span>to get detailed information</span>
    </p>
  );
}

function ScreenshotScroller({ title, screenshots }) {
  const scrollerRef = useRef(null);
  const [index, setIndex] = useState(0);
  const last = screenshots.length - 1;

  function showShot(next) {
    const scroller = scrollerRef.current;
    const cell = scroller?.children[next];
    if (!scroller || !cell) return;
    scroller.scrollTo({ left: cell.offsetLeft, behavior: "smooth" });
    setIndex(next);
  }

  return (
    <section className="portfolio-modal-section portfolio-modal-screenshots-scroll">
      <h3 className="portfolio-modal-section-title">Screenshots</h3>
      <div className="portfolio-modal-shots-frame">
        <button
          type="button"
          className="portfolio-shot-arrow prev"
          aria-label="Previous screenshot"
          disabled={index === 0}
          onClick={() => showShot(index - 1)}
        >
          ‹
        </button>
        <div className="portfolio-modal-shots-scroll" ref={scrollerRef} role="list">
          {screenshots.map((src, shot) => (
            <figure key={src} className="portfolio-modal-shots-scroll-cell" role="listitem">
              <img src={src} alt={`${title} screenshot ${shot + 1}`} loading="lazy" />
            </figure>
          ))}
        </div>
        <button
          type="button"
          className="portfolio-shot-arrow next"
          aria-label="Next screenshot"
          disabled={index === last}
          onClick={() => showShot(index + 1)}
        >
          ›
        </button>
      </div>
    </section>
  );
}

function ProjectModal({ project, onClose }) {
  const [shotIndex, setShotIndex] = useState(0);
  const [readmeOpen, setReadmeOpen] = useState(false);
  const [tab, setTab] = useState("intro");
  const [designOpen, setDesignOpen] = useState(false);

  const isEnglishVocab = project.modalType === "english-vocab";
  const isCurrency = project.modalType === "currency";
  const isIspShopping = project.modalType === "isp-shopping";
  const isUntilLater = project.modalType === "until-later";
  const isYearReview = project.modalType === "year-in-review";
  const hasStoryScroll =
    project.mediaLayout === "story-scroll" &&
    Array.isArray(project.storyBlocks) &&
    project.storyBlocks.length > 0;
  const hasVideo = Boolean(project.video);
  const hasScreenshots = Array.isArray(project.screenshots) && project.screenshots.length > 0;
  const shotGridLayout = project.screenshotLayout === "grid-2x2";
  const shotStackLayout = project.screenshotLayout === "stack-vertical";
  const shotScrollLayout = project.screenshotLayout === "scroll-horizontal";
  const shotSideBySideLayout = project.screenshotLayout === "side-by-side";
  const videoShotsSplit =
    project.mediaLayout === "video-screenshots-split" && hasVideo && hasScreenshots;
  const hasCarouselShots =
    hasScreenshots &&
    !shotGridLayout &&
    !shotStackLayout &&
    !shotScrollLayout &&
    !shotSideBySideLayout &&
    !videoShotsSplit &&
    !hasStoryScroll;
  const shot = hasCarouselShots ? project.screenshots[shotIndex] : null;

  const tabs = isEnglishVocab
    ? [
        { id: "intro", label: "Project introduction" },
        { id: "tutorial", label: "Tutorial" },
      ]
    : isCurrency
      ? [
          { id: "basic", label: "Basic introduction" },
          { id: "thoughts", label: "Special thoughts" },
        ]
      : isIspShopping
        ? [
            { id: "leadership", label: "Leadership" },
            { id: "modeling", label: "Modeling Capability" },
          ]
        : isUntilLater
          ? [
              { id: "film", label: "Film" },
              { id: "process", label: "Process" },
            ]
          : [];

  const activeTab = tabs.some((item) => item.id === tab) ? tab : tabs[0]?.id ?? "intro";

  return (
    <>
      {designOpen ? (
        <WritingPdfModal
          sample={{
            title: "COMP3114 Information System Project, Design 4.1–4.4",
            file: ISP_DESIGN_FILE,
          }}
          onClose={() => setDesignOpen(false)}
        />
      ) : null}
      <div className="portfolio-modal-backdrop" role="dialog" aria-modal="true">
        <div className={`portfolio-modal${isYearReview ? " portfolio-modal-year-review" : ""}`}>
          <button type="button" className="portfolio-modal-close" onClick={onClose}>
            Close
          </button>
          <header>
            <p className="eyebrow">Project</p>
            <h2>{project.title}</h2>
            <p>{project.summary}</p>
            <ProjectLinks project={project} className="portfolio-modal-site" placement="header" />
          </header>

          {tabs.length > 0 ? (
            <nav className="portfolio-modal-tabs" aria-label="Project sections">
              {tabs.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`portfolio-modal-tab-btn ${activeTab === item.id ? "active" : ""}`}
                  onClick={() => setTab(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          ) : null}

          {isYearReview ? (
            <>
              <section className="portfolio-modal-section">
                <h3 className="portfolio-modal-section-title">Film</h3>
                <div className="portfolio-modal-video">
                  <video src={project.video} controls preload="metadata" playsInline poster={project.cover} />
                </div>
              </section>
              <section className="portfolio-modal-text">
                <h3>Director’s note</h3>
                {project.concept.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </section>
              <section className="portfolio-modal-text">
                <h3>Making the film</h3>
                <p>{project.process}</p>
              </section>
            </>
          ) : isIspShopping && activeTab === "leadership" ? (
            <section className="portfolio-modal-thoughts portfolio-modal-split portfolio-leadership-panel">
                <p className="portfolio-modal-role">
                  <span>Role</span> {project.role}
                </p>
                {project.leadershipIntro ? <p>{project.leadershipIntro}</p> : null}
                {project.leadershipDivision ? (
                <div className="portfolio-leadership-block">
                  <h3 className="portfolio-modal-section-title">1. {project.leadershipDivision.title}</h3>
                  <p>{project.leadershipDivision.narrative}</p>
                  {project.leadershipDivision.image ? (
                    <figure className="portfolio-division-figure">
                      <IspZoomableImage
                        src={project.leadershipDivision.image}
                        alt={project.leadershipDivision.imageAlt ?? "Team division of labor"}
                        lightboxPannable
                        whiteBackground
                      >
                        <div className="portfolio-division-frame">
                          <img
                            src={project.leadershipDivision.image}
                            alt=""
                            aria-hidden="true"
                          />
                        </div>
                      </IspZoomableImage>
                      {project.leadershipDivision.imageCaption ? (
                        <figcaption>{project.leadershipDivision.imageCaption}</figcaption>
                      ) : null}
                    </figure>
                  ) : null}
                </div>
              ) : null}
              {project.leadershipCommunication ? (
                <div className="portfolio-leadership-block">
                  <h3 className="portfolio-modal-section-title">
                    2. {project.leadershipCommunication.title}
                  </h3>
                  <p>{project.leadershipCommunication.narrative}</p>
                  {ISP_WORKBOOKS[project.leadershipCommunication.workbookId] ? (
                    <WordDocumentViewer document={ISP_WORKBOOKS[project.leadershipCommunication.workbookId]} />
                  ) : null}
                </div>
              ) : null}
              {project.leadershipPlanning ? (
                <div className="portfolio-leadership-block">
                  <h3 className="portfolio-modal-section-title">3. {project.leadershipPlanning.title}</h3>
                  <p>{project.leadershipPlanning.narrative}</p>
                  <div className="portfolio-leadership-phases">
                    <div>
                      <h4 className="portfolio-leadership-phase-title">Before the meeting</h4>
                      <ul className="portfolio-modal-bullet-list">
                        {project.leadershipPlanning.beforeMeeting.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="portfolio-leadership-phase-title">After the meeting</h4>
                      <ul className="portfolio-modal-bullet-list">
                        {project.leadershipPlanning.afterMeeting.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  {ISP_WORKBOOKS[project.leadershipPlanning.beforeMeetingDocId] ? (
                    <div className="portfolio-leadership-doc">
                      <WordDocumentViewer
                        document={ISP_WORKBOOKS[project.leadershipPlanning.beforeMeetingDocId]}
                      />
                    </div>
                  ) : null}
                  {project.leadershipPlanning.closing ? (
                    <p className="portfolio-leadership-closing">{project.leadershipPlanning.closing}</p>
                  ) : null}
                </div>
              ) : null}
              {project.leadershipSupervisor ? (
                <div className="portfolio-leadership-block">
                  <h3 className="portfolio-modal-section-title">4. {project.leadershipSupervisor.title}</h3>
                  <p>{project.leadershipSupervisor.narrative}</p>
                  {ISP_WORKBOOKS[project.leadershipSupervisor.questionsDocId] ? (
                    <WordDocumentViewer document={ISP_WORKBOOKS[project.leadershipSupervisor.questionsDocId]} />
                  ) : null}
                </div>
              ) : null}
              {project.leadershipMotivation ? (
                <div className="portfolio-leadership-block">
                  <h3 className="portfolio-modal-section-title">5. {project.leadershipMotivation.title}</h3>
                  <p>{project.leadershipMotivation.narrative}</p>
                  {Array.isArray(project.leadershipMotivation.practices) &&
                  project.leadershipMotivation.practices.length > 0 ? (
                    <ul className="portfolio-modal-bullet-list portfolio-motivation-list">
                      {project.leadershipMotivation.practices.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                  {project.leadershipMotivation.closing ? (
                    <p className="portfolio-leadership-closing">{project.leadershipMotivation.closing}</p>
                  ) : null}
                </div>
              ) : null}
            </section>
          ) : isIspShopping && activeTab === "modeling" ? (
            <IspModelingPanel project={project} onOpenDesign={() => setDesignOpen(true)} />
          ) : isCurrency && activeTab === "thoughts" ? (
            <section className="portfolio-modal-thoughts">
              <p>{project.specialThoughts}</p>
            </section>
          ) : isEnglishVocab && activeTab === "intro" ? (
            <>
              <section className="portfolio-modal-section">
                <h3 className="portfolio-modal-section-title">Description</h3>
                <div className="portfolio-modal-text-block">
                  <p className="portfolio-modal-details">{project.details}</p>
                  {project.readmeMarkdown ? (
                    <ReadmeLinkButton onClick={() => setReadmeOpen(true)} />
                  ) : null}
                </div>
              </section>

              <section
                className="portfolio-english-media-split"
                aria-label="Demo video and app screenshots"
              >
                <div className="portfolio-english-media-col">
                  <h3 className="portfolio-modal-section-title">Demo Video</h3>
                  <div className="portfolio-modal-video portfolio-english-video">
                    <video src={project.video} controls preload="metadata" />
                  </div>
                </div>
                <div className="portfolio-english-media-col">
                  <h3 className="portfolio-modal-section-title">Screenshots</h3>
                  <div className="portfolio-english-shots-stack">
                    {project.screenshotFigures?.map((figure) => (
                      <figure key={figure.src} className="portfolio-english-shot">
                        <div className="portfolio-modal-figure-frame">
                          <img src={figure.src} alt={figure.alt} />
                        </div>
                        <figcaption>{figure.caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              </section>
            </>
          ) : isEnglishVocab && activeTab === "tutorial" ? (
            <section className="portfolio-tutorial-panel" aria-label="Tutorial document">
              <p className="portfolio-tutorial-intro">{project.tutorialIntro}</p>
              <div className="portfolio-tutorial-shell">
                <div className="portfolio-tutorial-chrome">
                  <span />
                  <span />
                  <span />
                  <span className="portfolio-tutorial-doc-title">
                    Document preview · Year 2 Mini-Project.pdf
                  </span>
                </div>
                <iframe
                  title="Year 2 Mini-Project instruction PDF"
                  src={project.tutorialPdf}
                  className="portfolio-tutorial-iframe"
                />
              </div>
            </section>
          ) : isUntilLater && activeTab === "film" ? (
            <section className="portfolio-modal-section">
              <h3 className="portfolio-modal-section-title">Film</h3>
              <div className="portfolio-modal-video">
                <video src={project.video} controls preload="metadata" />
              </div>
              <p className="until-later-film-note">
                {project.details.split(/\n\s*\n/)[0].trim()}
              </p>
            </section>
          ) : isUntilLater && activeTab === "process" ? (
            <UntilLaterFolderBrowser />
          ) : (
            <>
              {isCurrency || project.readmeMarkdown ? (
                <section className="portfolio-modal-section">
                  <h3 className="portfolio-modal-section-title">Description</h3>
                  <div className="portfolio-modal-text-block">
                    {project.readmeMarkdown ? (
                      <ReadmeLinkButton onClick={() => setReadmeOpen(true)} />
                    ) : null}
                  </div>
                </section>
              ) : hasStoryScroll ? null : project.explain ? (
                <NaiveApplicationExplain explain={project.explain} preview={project.preview} />
              ) : project.details ? (
                <section className="portfolio-modal-text">
                  <h3>Full Description</h3>
                  {project.details
                    .split(/\n\s*\n/)
                    .filter((paragraph) => paragraph.trim())
                    .map((paragraph) => (
                      <p key={paragraph.slice(0, 48)}>{paragraph.trim()}</p>
                    ))}
                </section>
              ) : null}

              {projectLinks(project, "before-screenshot").length > 0 ? (
                <section className="portfolio-shot-bridge">
                  {projectLinks(project, "before-screenshot").map((link) => (
                    <p key={link.href}>
                      {link.note ? <span>{link.note}</span> : null}
                      <a href={link.href} target="_blank" rel="noreferrer">
                        {link.label}
                      </a>
                    </p>
                  ))}
                </section>
              ) : null}

              {hasStoryScroll ? (
                <section
                  className="portfolio-modal-section portfolio-modal-story-scroll"
                  aria-label="Project walkthrough"
                >
                  <div className="portfolio-story-scroll">
                    {project.storyBlocks.map((block, index) =>
                      block.kind === "image" ? (
                        <figure key={`img-${index}`} className="portfolio-story-image">
                          {block.caption ? (
                            <figcaption>{block.caption}</figcaption>
                          ) : null}
                          <img
                            src={block.src}
                            alt={block.caption || `${project.title} screenshot ${index + 1}`}
                            loading="lazy"
                          />
                        </figure>
                      ) : (
                        <div key={`text-${index}`} className="portfolio-story-text">
                          {block.title ? <h3>{block.title}</h3> : null}
                          {block.body ? <p>{block.body}</p> : null}
                        </div>
                      ),
                    )}
                  </div>
                </section>
              ) : null}

              {videoShotsSplit ? (
                <section
                  className="portfolio-modal-section"
                  aria-label="Demo video and app screenshots"
                >
                  <h3 className="portfolio-modal-section-title">Demo Video & Screenshots</h3>
                  <div className="portfolio-video-shots-split">
                    <div className="portfolio-video-shots-video">
                      <div className="portfolio-modal-video">
                        <video src={project.video} controls preload="metadata" />
                      </div>
                    </div>
                    <div className="portfolio-video-shots-stack">
                      {project.screenshots.map((src, index) => (
                        <img
                          key={src}
                          src={src}
                          alt={`${project.title} screenshot ${index + 1}`}
                          loading="lazy"
                        />
                      ))}
                    </div>
                  </div>
                </section>
              ) : hasVideo ? (
                <section className="portfolio-modal-section">
                  <h3 className="portfolio-modal-section-title">Demo Video</h3>
                  <div className="portfolio-modal-video">
                    <video src={project.video} controls preload="metadata" />
                  </div>
                </section>
              ) : null}

              {hasScreenshots && shotSideBySideLayout && !videoShotsSplit && !hasStoryScroll ? (
                <section className="portfolio-modal-section portfolio-modal-screenshots-side">
                  <h3 className="portfolio-modal-section-title">Screenshots</h3>
                  <div className="portfolio-modal-shots-side" role="list">
                    {project.screenshots.map((src, index) => (
                      <figure key={src} className="portfolio-modal-shots-side-cell" role="listitem">
                        <img
                          src={src}
                          alt={`${project.title} screenshot ${index + 1}`}
                          loading="lazy"
                        />
                      </figure>
                    ))}
                  </div>
                </section>
              ) : hasScreenshots && shotScrollLayout && !videoShotsSplit && !hasStoryScroll ? (
                <ScreenshotScroller
                  key={project.id}
                  title={project.title}
                  screenshots={project.screenshots}
                />
              ) : hasScreenshots && shotStackLayout && !videoShotsSplit && !hasStoryScroll ? (
                <section className="portfolio-modal-section portfolio-modal-screenshots-stack">
                  <h3 className="portfolio-modal-section-title">Screenshots</h3>
                  <div className="portfolio-modal-shots-stack" role="list">
                    {project.screenshots.map((src, index) => (
                      <figure key={src} className="portfolio-modal-shots-stack-cell" role="listitem">
                        <img
                          src={src}
                          alt={`${project.title} screenshot ${index + 1}`}
                          loading="lazy"
                        />
                      </figure>
                    ))}
                  </div>
                </section>
              ) : hasScreenshots && shotGridLayout && !videoShotsSplit && !hasStoryScroll ? (
                <section className="portfolio-modal-section portfolio-modal-screenshots-grid">
                  <h3 className="portfolio-modal-section-title">Screenshots</h3>
                  <div className="portfolio-modal-shots-grid" role="list">
                    {project.screenshots.map((src, index) => (
                      <figure key={src} className="portfolio-modal-shots-grid-cell" role="listitem">
                        <img
                          src={src}
                          alt={`${project.title} screenshot ${index + 1}`}
                          loading="lazy"
                        />
                      </figure>
                    ))}
                  </div>
                </section>
              ) : hasCarouselShots ? (
                <section className="portfolio-modal-section portfolio-modal-carousel">
                  <h3 className="portfolio-modal-section-title">Screenshots</h3>
                  <div className="portfolio-modal-shot-wrap">
                    <img src={shot} alt={`${project.title} screenshot ${shotIndex + 1}`} />
                    <div className="portfolio-modal-shots">
                      {project.screenshots.map((src, index) => (
                        <button
                          key={src}
                          type="button"
                          className={index === shotIndex ? "active" : ""}
                          onClick={() => setShotIndex(index)}
                        >
                          {index + 1}
                        </button>
                      ))}
                    </div>
                  </div>
                </section>
              ) : null}
            </>
          )}
        </div>
      </div>

      {project.readmeMarkdown ? (
        <ReadmePreviewModal
          open={readmeOpen}
          onClose={() => setReadmeOpen(false)}
          markdown={project.readmeMarkdown}
        />
      ) : null}
    </>
  );
}

function restoreWindowScroll(y) {
  window.scrollTo(0, y);
  requestAnimationFrame(() => {
    window.scrollTo(0, y);
  });
}

export function PortfolioPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeProjectId, setActiveProjectId] = useState(null);
  const scrollYRef = useRef(0);
  const restoreScrollRef = useRef(false);

  const allProjects = useMemo(
    () =>
      PROJECT_SECTIONS.flatMap((section) => {
        if (Array.isArray(section.groups)) {
          return section.groups.flatMap((group) => group.projects);
        }
        return section.projects ?? [];
      }),
    [],
  );
  const activeProject =
    activeProjectId == null
      ? null
      : allProjects.find((project) => project.id === activeProjectId) ?? null;

  useEffect(() => {
    const id = decodeURIComponent(location.hash.replace(/^#/, ""));
    if (!id) {
      setActiveProjectId(null);
      return;
    }
    if (allProjects.some((project) => project.id === id)) {
      setActiveProjectId(id);
    }
  }, [allProjects, location.hash]);

  useEffect(() => {
    if (!activeProject) return undefined;
    const y = window.scrollY;
    if (y > 0) scrollYRef.current = y;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      restoreWindowScroll(scrollYRef.current);
    };
  }, [activeProject]);

  useLayoutEffect(() => {
    if (!restoreScrollRef.current || location.hash) return;
    restoreWindowScroll(scrollYRef.current);
    requestAnimationFrame(() => {
      restoreScrollRef.current = false;
    });
  }, [location.hash]);

  function openProject(project) {
    scrollYRef.current = window.scrollY;
    restoreScrollRef.current = false;
    setActiveProjectId(project.id);
    if (location.hash !== `#${project.id}`) {
      navigate(`#${project.id}`, { replace: true, preventScrollReset: true });
    }
  }

  function closeProject() {
    restoreScrollRef.current = true;
    setActiveProjectId(null);
    if (location.hash) {
      navigate(
        { pathname: location.pathname, search: location.search, hash: "" },
        { replace: true, preventScrollReset: true },
      );
    } else {
      restoreScrollRef.current = false;
      restoreWindowScroll(scrollYRef.current);
    }
  }

  return (
    <main className="portfolio-page">
      <header className="portfolio-header">
        <p className="eyebrow">Portfolio</p>
        <h1>Work & Experiments</h1>
        <p>
          Exploring how people make decisions, work with AI, and express emotion through technology.
        </p>
        <Link to="/" className="text-link">
          ← Back to Home
        </Link>
      </header>

      {PROJECT_SECTIONS.map((section) => (
        <ProjectSection
          key={section.title}
          title={section.title}
          intro={section.intro}
          projects={section.projects}
          groups={section.groups}
          accentClass={section.accentClass}
          collapsible={section.collapsible}
          onOpenProject={openProject}
        />
      ))}

      {activeProject ? (
        <ProjectModal project={activeProject} onClose={closeProject} />
      ) : null}
    </main>
  );
}
