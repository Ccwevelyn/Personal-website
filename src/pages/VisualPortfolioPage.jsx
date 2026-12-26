import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { StoryPanelsViewer } from "../components/interact/StoryPanelsViewer";
import { STORY_PANELS_PDF, STORY_PANELS_TITLE } from "../components/storyPanelsMedia";
import "../styles/interact.css";

export function VisualPortfolioPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${STORY_PANELS_TITLE} | Evelyn`;
    return () => {
      document.title = previousTitle;
    };
  }, []);

  function goBack() {
    try {
      if (document.referrer && new URL(document.referrer).origin === window.location.origin) {
        navigate(-1);
        return;
      }
    } catch {
      /* ignore */
    }
    navigate("/hello");
  }

  return (
    <main className="visual-portfolio-page" aria-label={STORY_PANELS_TITLE}>
      <header className="visual-portfolio-bar">
        <button type="button" onClick={goBack}>
          Back
        </button>
        <p>{STORY_PANELS_TITLE}</p>
        <a href={STORY_PANELS_PDF} target="_blank" rel="noreferrer">
          Open PDF
        </a>
      </header>
      <StoryPanelsViewer />
    </main>
  );
}
