import { useEffect, useMemo, useState } from "react";
import UNTIL_LATER_ARCHIVE from "../data/untilLaterArchive.json";
import "../styles/untilLaterFolders.css";

const HIDDEN_FILE_NAMES = new Set(["等.docx"]);

const ENGLISH_LABELS = {
  A约定: "A · The promise",
  B初遇: "B · First meeting",
  C每一次回家: "C · Coming home",
  D我们说好的以后: "D · The later we promised",
  E最后一张照片: "E · The last photo",
  F身体还记得你: "F · The body still remembers",
  G我已经大四了: "G · Senior year",
  "H这一次，我们出发吧": "H · This time, we leave",
  "人.png": "Person still",
  "猫.png": "Cat still",
  "等以后-封面.jpg": "Cover",
  "等以后.mp4": "Final film",
};

const SHOT_FOLDER_NAMES = [
  "A约定",
  "B初遇",
  "C每一次回家",
  "D我们说好的以后",
  "E最后一张照片",
  "F身体还记得你",
  "G我已经大四了",
  "H这一次，我们出发吧",
];

function englishLabel(name) {
  return ENGLISH_LABELS[name] ?? "";
}

function isHiddenFile(item) {
  return Boolean(item && HIDDEN_FILE_NAMES.has(item.name));
}

function visibleItems(items) {
  return (items ?? []).filter((item) => !isHiddenFile(item));
}

function childNamed(folder, name) {
  return folder?.children?.find((item) => item.name === name) ?? null;
}

function folderAt(root, path) {
  return path.reduce((folder, name) => {
    const next = folder?.children?.find((item) => item.type === "folder" && item.name === name);
    return next ?? folder;
  }, root);
}

function fileKindLabel(item) {
  if (item.type === "folder") return "Folder";
  if (item.type === "image") return "Image";
  if (item.type === "video") return "Video";
  return "File";
}

function FolderGlyph() {
  return (
    <svg className="until-folder-glyph" viewBox="0 0 64 48" aria-hidden="true">
      <path
        d="M4 12.5c0-2.5 2-4.5 4.5-4.5H24l4.2 4.5H55.5c2.5 0 4.5 2 4.5 4.5v22c0 2.5-2 4.5-4.5 4.5h-47C6 43.5 4 41.5 4 39V12.5Z"
        fill="currentColor"
        opacity="0.92"
      />
      <path d="M4 18h56v21c0 2.5-2 4.5-4.5 4.5h-47C6 43.5 4 41.5 4 39V18Z" fill="currentColor" />
    </svg>
  );
}

function FileGlyph({ type }) {
  if (type === "video") {
    return (
      <svg className="until-file-glyph" viewBox="0 0 48 48" aria-hidden="true">
        <rect x="6" y="10" width="36" height="28" rx="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M20 18.5v11l10-5.5-10-5.5Z" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg className="until-file-glyph" viewBox="0 0 48 48" aria-hidden="true">
      <rect x="7" y="9" width="34" height="30" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="18" cy="19" r="3" fill="currentColor" />
      <path d="M10 34.5 19 25l6 6 5-4 8 7.5" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function evenGridColumns(count, maxCols = 4) {
  // Keep a single (or empty) tile at the same 4-col size as sibling folders.
  if (count <= 1) return maxCols;
  if (count <= maxCols) return count;
  let bestC = maxCols;
  let bestImbalance = Infinity;
  let bestRows = Infinity;
  for (let c = 2; c <= Math.min(maxCols, count); c += 1) {
    const rows = Math.ceil(count / c);
    const last = count - c * (rows - 1);
    const imbalance = c - last;
    if (imbalance < bestImbalance || (imbalance === bestImbalance && rows < bestRows)) {
      bestImbalance = imbalance;
      bestRows = rows;
      bestC = c;
    }
  }
  return bestC;
}

function FolderGrid({ items, onOpen, columns, emptyName }) {
  const shown = visibleItems(items);
  const cols = columns ?? evenGridColumns(shown.length);
  const tiles =
    shown.length > 0
      ? shown
      : [{ type: "folder", name: emptyName || "Empty", empty: true }];
  return (
    <div className="until-folder-grid" style={{ "--until-cols": cols }} role="list">
      {tiles.map((item) => {
        const label = englishLabel(item.name);
        const thumb = (
          <span className="until-folder-thumb">
            {item.type === "folder" ? (
              <FolderGlyph />
            ) : item.type === "image" ? (
              <img src={item.src} alt="" loading="lazy" />
            ) : item.type === "video" ? (
              <video src={item.src} muted preload="metadata" />
            ) : (
              <FileGlyph type={item.type} />
            )}
          </span>
        );
        const meta = (
          <span className="until-folder-meta">
            <span className="until-folder-name">{item.name}</span>
            {label ? <span className="until-folder-en">{label}</span> : null}
            <span className="until-folder-kind">
              {fileKindLabel(item)}
              {item.note ? ` · ${item.note}` : ""}
            </span>
          </span>
        );
        if (item.empty) {
          return (
            <div
              key="empty-folder"
              className="until-folder-item until-folder-item-folder"
              role="listitem"
            >
              {thumb}
              {meta}
            </div>
          );
        }
        return (
          <button
            key={`${item.type}-${item.name}`}
            type="button"
            className={`until-folder-item until-folder-item-${item.type}`}
            onClick={() => onOpen(item)}
            role="listitem"
          >
            {thumb}
            {meta}
          </button>
        );
      })}
    </div>
  );
}

function FileViewer({ viewer, images, onClose, onShow }) {
  useEffect(() => {
    if (!viewer) return undefined;
    function onKey(event) {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
      }
      if (viewer.type !== "image") return;
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        const index = images.findIndex((item) => item.src === viewer.src);
        if (index < 0) return;
        const delta = event.key === "ArrowRight" ? 1 : -1;
        const next = images[(index + delta + images.length) % images.length];
        if (next) onShow(next);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [images, onClose, onShow, viewer]);

  if (!viewer || isHiddenFile(viewer) || (viewer.type !== "image" && viewer.type !== "video")) {
    return null;
  }

  return (
    <div
      className="until-folder-viewer"
      role="dialog"
      aria-modal="true"
      aria-label={viewer.name}
      onClick={onClose}
    >
      <div className="until-folder-viewer-panel" onClick={(event) => event.stopPropagation()}>
        <div className="until-folder-viewer-bar">
          <p>
            <strong>{viewer.name}</strong>
            {englishLabel(viewer.name) ? <span>{englishLabel(viewer.name)}</span> : null}
          </p>
          <button type="button" onClick={onClose}>
            Close
          </button>
        </div>
        {viewer.type === "image" ? (
          <img src={viewer.src} alt={viewer.name} />
        ) : viewer.type === "video" ? (
          <video src={viewer.src} controls autoPlay preload="metadata" />
        ) : null}
      </div>
    </div>
  );
}

export function UntilLaterFolderBrowser() {
  const [browse, setBrowse] = useState(null);
  const [viewer, setViewer] = useState(null);

  const characterFolder = childNamed(UNTIL_LATER_ARCHIVE, "Character stills");
  const keyFramesFolder = childNamed(UNTIL_LATER_ARCHIVE, "Key frames");
  const clipsFolder = childNamed(UNTIL_LATER_ARCHIVE, "Clips");
  const finalFolder = childNamed(UNTIL_LATER_ARCHIVE, "Final cut");
  const shotFolders = SHOT_FOLDER_NAMES.map((name) => childNamed(keyFramesFolder, name)).filter(Boolean);

  const steps = [
    {
      id: "script",
      title: "Script",
      body: "I wrote the script first, before any picture. The film stays in first person, spoken to the cat.",
      items: [],
    },
    {
      id: "characters",
      title: "Character stills",
      body: "I locked look-dev stills for myself and the cat from real photos. Text-to-image and image-to-image used GPT-Image-2.5-Sunburst.",
      items: characterFolder?.children ?? [],
    },
    {
      id: "frames",
      title: "Key frames",
      body: "Each shot started as a still. GPT-Image-2.5-Sunburst generated the key frames, kept in folders A through H.",
      items: shotFolders,
      openPathFor: (item) => ["Key frames", item.name],
    },
    {
      id: "clips",
      title: "Image-to-video clips",
      body: "I turned those stills into short clips with Seedance 2.5.",
      items: clipsFolder ? [clipsFolder] : [],
      openPathFor: () => ["Clips"],
    },
    {
      id: "cut",
      title: "Final cut",
      body: "I cut the film in CapCut: order, titles, color, voice, and music.",
      items: visibleItems(finalFolder?.children),
    },
  ];

  const current = useMemo(
    () => (browse ? folderAt(UNTIL_LATER_ARCHIVE, browse.path) : null),
    [browse],
  );
  const browseItems = visibleItems(current?.children);
  const overviewImages = steps.flatMap((step) => step.items.filter((item) => item.type === "image"));
  const viewerImages = browse
    ? browseItems.filter((item) => item.type === "image")
    : overviewImages;

  function openFolder(path) {
    setViewer(null);
    setBrowse((currentBrowse) => ({
      path,
      entry: currentBrowse?.entry ?? path,
    }));
  }

  function goUp() {
    setViewer(null);
    setBrowse((currentBrowse) => {
      if (!currentBrowse) return null;
      if (currentBrowse.path.length <= currentBrowse.entry.length) return null;
      return { ...currentBrowse, path: currentBrowse.path.slice(0, -1) };
    });
  }

  function goTo(index) {
    setViewer(null);
    if (index <= 0) {
      setBrowse(null);
      return;
    }
    setBrowse((currentBrowse) => {
      if (!currentBrowse) return null;
      return { ...currentBrowse, path: currentBrowse.path.slice(0, index) };
    });
  }

  function openItem(item, pathForFolder) {
    if (isHiddenFile(item) || item.type === "document") return;
    if (item.type === "folder") {
      openFolder(pathForFolder ?? [...(browse?.path ?? []), item.name]);
      return;
    }
    setViewer(item);
  }

  const crumbs = browse
    ? [
        { name: "process", label: "Process" },
        ...browse.path.map((name) => ({ name, label: englishLabel(name) || name })),
      ]
    : [];

  return (
    <section className="until-folder-browser" aria-label="Until Later making process">
      {browse ? (
        <>
          <div className="until-folder-toolbar">
            <button type="button" className="until-folder-back" onClick={goUp}>
              Back
            </button>
            <nav className="until-folder-crumbs" aria-label="Folder path">
              {crumbs.map((crumb, index) => (
                <span key={`${crumb.name}-${index}`} className="until-folder-crumb">
                  {index > 0 ? <span className="until-folder-crumb-sep">/</span> : null}
                  <button type="button" onClick={() => goTo(index)}>
                    {crumb.label}
                  </button>
                </span>
              ))}
            </nav>
          </div>
          <p className="until-folder-lead">
            Open a folder to see the files for this step. Back returns to the process.
          </p>
          <FolderGrid
            items={browseItems}
            emptyName={current?.name}
            columns={browse.path.length === 1 && browse.path[0] === "Key frames" ? 4 : undefined}
            onOpen={(item) => openItem(item)}
          />
        </>
      ) : (
        <div className="until-process">
          <ol className="until-process-steps">
            {steps.map((step, index) => (
              <li key={step.id} className="until-process-step">
                <div className="until-process-step-head">
                  <span className="until-process-index">{String(index + 1).padStart(2, "0")}</span>
                  <h4>{step.title}</h4>
                </div>
                <p>{step.body}</p>
                {step.items.length > 0 ? (
                  <FolderGrid
                    items={visibleItems(step.items)}
                    columns={step.id === "frames" ? 4 : undefined}
                    onOpen={(item) => openItem(item, step.openPathFor?.(item))}
                  />
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      )}

      <FileViewer
        viewer={viewer}
        images={viewerImages}
        onClose={() => setViewer(null)}
        onShow={setViewer}
      />
    </section>
  );
}
