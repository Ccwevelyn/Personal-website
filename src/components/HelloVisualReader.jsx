import { lazy, Suspense, useEffect } from "react";
import { STORY_PANELS_PDF } from "./storyPanelsMedia";

const StoryPanelsViewer = lazy(() =>
  import("./interact/StoryPanelsViewer").then((module) => ({
    default: module.StoryPanelsViewer,
  })),
);

export function HelloVisualReader({ open, onClose, copy, title }) {
  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="hello-reader" role="dialog" aria-modal="true" aria-label={title}>
      <header className="hello-reader-bar">
        <button type="button" className="hello-reader-back" onClick={onClose}>
          {copy.back}
        </button>
        <p className="hello-reader-title">{title}</p>
        <a
          className="hello-reader-pdf"
          href={STORY_PANELS_PDF}
          target="_blank"
          rel="noreferrer"
        >
          {copy.openVisualPdf}
        </a>
      </header>
      <div className="hello-reader-body">
        <Suspense fallback={<p className="hello-reader-status">{copy.visualLoading}</p>}>
          <StoryPanelsViewer className="hello-reader-viewer" />
        </Suspense>
      </div>
    </div>
  );
}
