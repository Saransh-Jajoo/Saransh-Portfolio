"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { codeToHtml } from "shiki";

type Props = {
  code: string;
  language?: string;
  explain?: string;
  title?: string;
};

export function SourceViewer({
  code,
  language = "javascript",
  explain,
  title = "algorithm.js",
}: Props) {
  const trimmedCode = useMemo(() => code.trim(), [code]);
  const codeKey = `${language}:${trimmedCode}`;
  const [rendered, setRendered] = useState<{ key: string; html: string }>({
    key: "",
    html: "",
  });
  const [copied, setCopied] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  const lines = useMemo(() => trimmedCode.split("\n"), [trimmedCode]);
  const html = rendered.key === codeKey ? rendered.html : "";

  useEffect(() => {
    let active = true;
    codeToHtml(trimmedCode, {
      lang: language,
      theme: "github-dark-default",
    })
      .then((result) => {
        if (active) setRendered({ key: codeKey, html: result });
      })
      .catch(() => {
        if (active) setRendered({ key: codeKey, html: "" });
      });
    return () => {
      active = false;
    };
  }, [trimmedCode, language, codeKey]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(trimmedCode);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-bg-2">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
        <div className="flex items-center gap-3">
          <span className="text-ink">{title}</span>
          <span>lang: {language}</span>
          <span>{lines.length} lines</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCollapsed((v) => !v)}
            className="cursor-pointer rounded border border-line px-2 py-0.5 text-ink hover:border-cyan hover:text-cyan"
          >
            {collapsed ? "expand" : "collapse"}
          </button>
          <button
            type="button"
            onClick={copy}
            className="cursor-pointer rounded border border-line px-2 py-0.5 text-ink hover:border-cyan hover:text-cyan"
          >
            {copied ? "copied" : "copy source"}
          </button>
        </div>
      </div>
      {explain ? (
        <p className="border-b border-line bg-bg px-3 py-2.5 text-xs leading-6 text-muted">
          <span className="mr-2 uppercase tracking-[0.14em] text-cyan">Algorithm:</span>
          {explain}
        </p>
      ) : null}
      {!collapsed ? (
        <div className="grid max-h-[420px] grid-cols-[40px_1fr] overflow-auto text-[11px] leading-5">
          <div
            aria-hidden="true"
            className="select-none border-r border-line bg-bg py-3 pr-2 text-right font-mono text-[10px] leading-5 text-muted/60"
          >
            {lines.map((_, idx) => (
              <div key={idx}>{idx + 1}</div>
            ))}
          </div>
          {html ? (
            <div
              className="overflow-x-auto p-3 [&_code]:block [&_code]:font-mono [&_code]:leading-5 [&_pre]:!m-0 [&_pre]:!bg-transparent [&_pre]:!p-0 [&_pre]:!leading-5"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          ) : (
            <pre className="m-0 overflow-x-auto p-3 font-mono text-[11px] leading-5 text-ink/90">
              <code>{trimmedCode}</code>
            </pre>
          )}
        </div>
      ) : null}
    </div>
  );
}
