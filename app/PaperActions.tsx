"use client";

import { useState } from "react";

type Props = {
  abstract: string;
  pdf?: string;
  doi?: string;
  apa: string;
  bibtex: string;
};

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="cite-copy"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          setCopied(false);
        }
      }}
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

export default function PaperActions({ abstract, pdf, doi, apa, bibtex }: Props) {
  const [open, setOpen] = useState<"abstract" | "cite" | null>(null);
  const toggle = (panel: "abstract" | "cite") => setOpen(open === panel ? null : panel);

  return (
    <div className="paper-actions">
      <div className="paper-buttons">
        <button
          type="button"
          className={`paper-button${open === "abstract" ? " is-active" : ""}`}
          aria-expanded={open === "abstract"}
          onClick={() => toggle("abstract")}
        >
          Abstract
          <span className="paper-caret" aria-hidden="true" />
        </button>
        {pdf && (
          <a className="paper-button" href={pdf} target="_blank" rel="noreferrer">
            PDF
          </a>
        )}
        <button
          type="button"
          className={`paper-button${open === "cite" ? " is-active" : ""}`}
          aria-expanded={open === "cite"}
          onClick={() => toggle("cite")}
        >
          Cite
          <span className="paper-caret" aria-hidden="true" />
        </button>
        {doi && (
          <a className="paper-button" href={`https://doi.org/${doi}`} target="_blank" rel="noreferrer">
            DOI
          </a>
        )}
      </div>

      {open === "abstract" && <p className="publication-abstract">{abstract}</p>}

      {open === "cite" && (
        <div className="cite-panel">
          <div className="cite-block">
            <div className="cite-head">
              <span>APA</span>
              <CopyButton text={apa} />
            </div>
            <p>{apa}</p>
          </div>
          <div className="cite-block">
            <div className="cite-head">
              <span>BibTeX</span>
              <CopyButton text={bibtex} />
            </div>
            <pre>{bibtex}</pre>
          </div>
        </div>
      )}
    </div>
  );
}
