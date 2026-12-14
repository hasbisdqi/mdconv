"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Eye } from "lucide-react";
import { urlTransform } from "@/lib/utils/markdown-exporter";

interface MarkdownPreviewPaneProps {
  markdown: string;
  previewId?: string;
  customCss?: string;
}

export function MarkdownPreviewPane({
  markdown,
  previewId = "markdown-preview",
  customCss = "",
}: MarkdownPreviewPaneProps) {
  return (
    <div className="flex h-full min-w-0 flex-col">
      <div className="flex h-11 shrink-0 items-center justify-between border-b px-4">
        <div className="flex items-center gap-2 text-xs font-medium">
          <Eye className="size-4 text-muted-foreground" />
          Preview
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-6 sm:p-10">
        <article
          id={previewId}
          className="prose prose-sm dark:prose-invert mx-auto max-w-3xl
            prose-headings:font-semibold
            prose-h1:text-3xl
            prose-h2:text-xl
            prose-p:leading-7
            prose-a:text-primary
            prose-img:my-6
            prose-img:h-auto
            prose-img:max-w-full
            prose-img:rounded-lg
            prose-table:text-sm
            prose-th:bg-muted
            prose-th:p-3
            prose-td:p-3
            prose-pre:rounded-lg
            prose-pre:border
            prose-pre:bg-muted
            prose-blockquote:border-l-primary"
        >
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            urlTransform={urlTransform}
          >
            {markdown}
          </ReactMarkdown>
        </article>
      </div>

      <div className="flex h-8 shrink-0 items-center justify-between border-t px-4 text-[11px] text-muted-foreground">
        <span>Rendered Markdown</span>
        <span>Auto refresh</span>
      </div>

      <style>{`
        @media print {
          @page {
            size: A4;
            margin: 20mm;
          }

          body {
            background: #ffffff !important;
          }

          body * {
            visibility: hidden;
          }

          #${previewId},
          #${previewId} * {
            visibility: visible;
          }

          #${previewId} {
            position: absolute;
            inset: 0;
            width: 100%;
            max-width: none;
            background: #ffffff !important;
            color: #111827 !important;
          }

          #${previewId} h1,
          #${previewId} h2,
          #${previewId} h3,
          #${previewId} h4,
          #${previewId} p,
          #${previewId} li,
          #${previewId} td,
          #${previewId} th,
          #${previewId} strong,
          #${previewId} em,
          #${previewId} blockquote,
          #${previewId} code,
          #${previewId} a {
            color: #111827 !important;
            text-decoration: none;
          }

          #${previewId} pre,
          #${previewId} :not(pre) > code,
          #${previewId} th {
            background-color: #f4f4f5 !important;
            color: #111827 !important;
          }

          #${previewId} pre {
            white-space: pre-wrap;
            overflow-wrap: break-word;
            border: 1px solid #d4d4d8 !important;
          }

          #${previewId} table,
          #${previewId} th,
          #${previewId} td {
            border-color: #d4d4d8 !important;
          }

          #${previewId} table {
            break-inside: avoid;
          }

          #${previewId} h1,
          #${previewId} h2,
          #${previewId} h3 {
            break-after: avoid;
          }

          #${previewId} img {
            max-width: 100%;
            height: auto;
          }
        }
        ${customCss}
      `}</style>
    </div>
  );
}