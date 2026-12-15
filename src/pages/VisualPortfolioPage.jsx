import { useEffect } from "react";
import { StoryPanelsViewer } from "../components/interact/StoryPanelsViewer";
import { STORY_PANELS_TITLE } from "../components/storyPanelsMedia";
import "../styles/interact.css";

export function VisualPortfolioPage() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${STORY_PANELS_TITLE} | Evelyn`;
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <main className="visual-portfolio-page" aria-label={STORY_PANELS_TITLE}>
      <StoryPanelsViewer fill />
    </main>
  );
}
