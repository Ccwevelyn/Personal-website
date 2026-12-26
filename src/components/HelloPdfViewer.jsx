import { useEffect, useRef, useState } from "react";
import { getDocument, GlobalWorkerOptions } from "pdfjs-dist";
import pdfWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url";

GlobalWorkerOptions.workerSrc = pdfWorker;

const PDFJS_WASM_URL = `${import.meta.env.BASE_URL}pdfjs/wasm/`;

function PdfPage({ pdf, pageNumber, maxDisplayWidth }) {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const renderTaskRef = useRef(null);
  const [visible, setVisible] = useState(pageNumber <= 2);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { rootMargin: "320px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || !pdf || !canvasRef.current || maxDisplayWidth <= 0) return undefined;

    let cancelled = false;

    (async () => {
      renderTaskRef.current?.cancel?.();
      try {
        const page = await pdf.getPage(pageNumber);
        if (cancelled) return;

        const canvas = canvasRef.current;
        const context = canvas.getContext("2d");
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
        const base = page.getViewport({ scale: 1 });
        const displayScale = maxDisplayWidth / base.width;
        const viewport = page.getViewport({ scale: displayScale * pixelRatio });

        canvas.width = viewport.width;
        canvas.height = viewport.height;
        canvas.style.width = `${Math.round(viewport.width / pixelRatio)}px`;
        canvas.style.height = `${Math.round(viewport.height / pixelRatio)}px`;

        const task = page.render({ canvas, canvasContext: context, viewport });
        renderTaskRef.current = task;
        await task.promise;
      } catch (error) {
        if (error?.name !== "RenderingCancelledException") {
          console.error(error);
        }
      }
    })();

    return () => {
      cancelled = true;
      renderTaskRef.current?.cancel?.();
    };
  }, [visible, pdf, pageNumber, maxDisplayWidth]);

  return (
    <div ref={rootRef} className="hello-pdf-sheet">
      <canvas ref={canvasRef} className="hello-pdf-page" />
    </div>
  );
}

export function HelloPdfViewer({ href, copy }) {
  const rootRef = useRef(null);
  const pdfRef = useRef(null);
  const [pdfDoc, setPdfDoc] = useState(null);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [maxDisplayWidth, setMaxDisplayWidth] = useState(320);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");
    setPdfDoc(null);
    setTotalPages(0);

    (async () => {
      try {
        const url = new URL(href, window.location.origin).href;
        const pdf = await getDocument({
          url,
          wasmUrl: PDFJS_WASM_URL,
        }).promise;
        if (cancelled) {
          pdf.destroy();
          return;
        }
        pdfRef.current = pdf;
        setPdfDoc(pdf);
        setTotalPages(pdf.numPages);
      } catch (loadError) {
        if (!cancelled) {
          setError(copy.pdfError);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
      pdfRef.current?.destroy?.();
      pdfRef.current = null;
    };
  }, [href, copy.pdfError]);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return undefined;

    const syncWidth = () => {
      const styles = getComputedStyle(node);
      const paddingX = parseFloat(styles.paddingLeft) + parseFloat(styles.paddingRight);
      setMaxDisplayWidth(Math.max(240, Math.floor(node.clientWidth - paddingX)));
    };

    syncWidth();
    const observer = new ResizeObserver(syncWidth);
    observer.observe(node);
    return () => observer.disconnect();
  }, [loading, pdfDoc]);

  return (
    <div ref={rootRef} className="hello-pdf">
      {loading ? <p className="hello-pdf-status">{copy.pdfLoading}</p> : null}
      {error ? (
        <div className="hello-pdf-status hello-pdf-error">
          <p>{copy.pdfError}</p>
          <a href={href} target="_blank" rel="noreferrer">
            {copy.openPdf}
          </a>
        </div>
      ) : null}
      {!loading && !error && pdfDoc
        ? Array.from({ length: totalPages }, (_, index) => (
            <PdfPage
              key={`${href}-${index + 1}`}
              pdf={pdfDoc}
              pageNumber={index + 1}
              maxDisplayWidth={maxDisplayWidth}
            />
          ))
        : null}
    </div>
  );
}
