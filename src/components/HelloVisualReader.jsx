import { lazy, Suspense, useEffect } from "react";

const StoryPanelsViewer = lazy(() =>
  import("./interact/StoryPanelsViewer").then((module) => ({
    default: module.StoryPanelsViewer,
  })),
);

function ReaderCloseIcon() {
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
        <span aria-hidden="true" />
        <p className="hello-reader-title">{title}</p>
        <button type="button" className="hello-reader-close" onClick={onClose} aria-label={copy.close}>
          <ReaderCloseIcon />
        </button>
      </header>
      <div className="hello-reader-body">
        <Suspense fallback={<p className="hello-reader-status">{copy.visualLoading}</p>}>
          <StoryPanelsViewer className="hello-reader-viewer" />
        </Suspense>
      </div>
    </div>
  );
}
