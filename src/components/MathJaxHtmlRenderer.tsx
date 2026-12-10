import React, { useEffect, useMemo, useRef } from "react";
import katex from "katex";
import { sanitizeMathHtml } from "../utils/html5Export";

declare global {
  interface Window {
    MathJax?: {
      typesetPromise?: (elements?: HTMLElement[]) => Promise<void>;
      typesetClear?: (elements?: HTMLElement[]) => void;
      startup?: {
        promise?: Promise<void>;
      };
    };
  }
}

interface MathJaxHtmlRendererProps {
  html: string;
  className?: string;
}

// Serialize MathJax typeset calls to avoid race conditions across rapid tab switches
let typesetQueue: Promise<void> = Promise.resolve();

/**
 * Fallback renderer using KaTeX if MathJax CDN is blocked or offline.
 */
function renderMathWithKatexFallback(container: HTMLElement) {
  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
  const textNodes: Text[] = [];
  let node: Node | null;
  while ((node = walker.nextNode())) {
    const parentTag = node.parentElement?.tagName;
    if (parentTag === "CODE" || parentTag === "PRE" || parentTag === "SCRIPT") {
      continue;
    }
    if (node.nodeValue && /\\\[|\\\(|(?<!\\)\$/.test(node.nodeValue)) {
      textNodes.push(node as Text);
    }
  }

  const mathRegex = /(\\\[[\s\S]*?\\\]|\$\$[\s\S]*?\$\$|\\\([\s\S]*?\\\)|\$[^$\n]+?\$)/g;

  for (const textNode of textNodes) {
    const text = textNode.nodeValue || "";
    const parts = text.split(mathRegex);
    if (parts.length <= 1) continue;

    const fragment = document.createDocumentFragment();
    for (const part of parts) {
      if (!part) continue;
      const isDisplay =
        (part.startsWith("\\[") && part.endsWith("\\]")) ||
        (part.startsWith("$$") && part.endsWith("$$"));
      const isInline =
        (part.startsWith("\\(") && part.endsWith("\\)")) ||
        (part.startsWith("$") && part.endsWith("$") && part.length > 2);

      if (isDisplay || isInline) {
        const tex = isDisplay ? part.slice(2, -2) : part.startsWith("\\(") ? part.slice(2, -2) : part.slice(1, -1);
        const wrapper = document.createElement(isDisplay ? "div" : "span");
        if (isDisplay) wrapper.className = "my-3 overflow-x-auto text-center";
        try {
          katex.render(tex, wrapper, {
            displayMode: isDisplay,
            throwOnError: false,
            strict: false,
          });
        } catch {
          wrapper.textContent = part;
        }
        fragment.appendChild(wrapper);
      } else {
        fragment.appendChild(document.createTextNode(part));
      }
    }
    textNode.parentNode?.replaceChild(fragment, textNode);
  }
}

export const MathJaxHtmlRenderer: React.FC<MathJaxHtmlRendererProps> = ({
  html,
  className = "",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const safeHtml = useMemo(() => sanitizeMathHtml(html), [html]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let cancelled = false;
    el.innerHTML = safeHtml;

    const runTypeset = async () => {
      if (cancelled || !containerRef.current) return;

      // Wait briefly if MathJax script is still initializing
      if (!window.MathJax?.typesetPromise) {
        await new Promise<void>((resolve) => {
          let attempts = 0;
          const timer = window.setInterval(() => {
            attempts += 1;
            if (window.MathJax?.typesetPromise || attempts >= 25) {
              window.clearInterval(timer);
              resolve();
            }
          }, 120);
        });
      }

      if (cancelled || !containerRef.current) return;

      const mjx = window.MathJax;
      if (mjx?.typesetPromise) {
        try {
          if (mjx.startup?.promise) {
            await mjx.startup.promise;
          }
          if (cancelled || !containerRef.current) return;
          mjx.typesetClear?.([containerRef.current]);
          await mjx.typesetPromise([containerRef.current]);
          return;
        } catch (err) {
          console.warn("MathJax typeset fallback to KaTeX:", err);
        }
      }

      if (!cancelled && containerRef.current) {
        renderMathWithKatexFallback(containerRef.current);
      }
    };

    typesetQueue = typesetQueue.then(runTypeset).catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [safeHtml]);

  return (
    <div
      ref={containerRef}
      className={`math-html5-content tex2jax_process ${className}`}
    />
  );
};
