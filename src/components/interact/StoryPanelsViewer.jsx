import { STORY_PANELS_PDF, STORY_PANELS_TITLE } from "../storyPanelsMedia";

const PDF_SRC = `${STORY_PANELS_PDF}#toolbar=0&navpanes=0&view=FitH`;

export function StoryPanelsViewer({ fill = false }) {
  return (
    <iframe
      className={fill ? "story-panels-frame story-panels-frame-fill" : "story-panels-frame"}
      title={STORY_PANELS_TITLE}
      src={PDF_SRC}
    />
  );
}
