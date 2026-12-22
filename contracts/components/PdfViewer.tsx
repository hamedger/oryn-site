"use client";

import { useRef } from "react";

interface Props {
  url: string | null;
  title?: string;
}

export function PdfViewer({ url, title = "PDF Preview" }: Props) {
  const frameRef = useRef<HTMLIFrameElement>(null);

  if (!url) {
    return <p className="muted">PDF not available.</p>;
  }

  function handlePrint() {
    try {
      const win = frameRef.current?.contentWindow;
      if (!win) throw new Error("no frame");
      win.focus();
      win.print();
    } catch {
      // Fallback: open the PDF in a new tab and print from there.
      const w = window.open(url!, "_blank");
      w?.addEventListener("load", () => w.print());
    }
  }

  return (
    <div className="pdf-viewer">
      <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
        <button type="button" className="btn" onClick={handlePrint}>
          Print
        </button>
        <a className="btn btn-ghost" href={url} target="_blank" rel="noopener noreferrer">
          Open in new tab
        </a>
        <a className="btn btn-ghost" href={url} download="oryn-contract.pdf">
          Download PDF
        </a>
      </div>
      <iframe ref={frameRef} src={url} title={title} />
    </div>
  );
}
