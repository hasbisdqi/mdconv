"use client";

import { useRef } from "react";
import { Code2 } from "lucide-react";

interface MarkdownEditorPaneProps {
  value: string;
  onChange: (value: string) => void;
}

export function MarkdownEditorPane({
  value,
  onChange,
}: MarkdownEditorPaneProps) {
  const lineNumbersRef = useRef<HTMLDivElement>(null);
  const lines = value.split("\n");

  const handleScroll = (e: React.UIEvent<HTMLTextAreaElement>) => {
    if (lineNumbersRef.current) {
      lineNumbersRef.current.scrollTop = e.currentTarget.scrollTop;
    }
  };

  return (
    <div className="flex h-full min-w-0 flex-col">
      <div className="flex h-11 shrink-0 items-center justify-between border-b px-4">
        <div className="flex items-center gap-2 text-xs font-medium">
          <Code2 className="size-4 text-muted-foreground" />
          Editor
        </div>

        <span className="text-xs text-muted-foreground">
          {value.length.toLocaleString()} characters
        </span>
      </div>

      <div className="flex min-h-0 flex-1 overflow-hidden">
        <div
          ref={lineNumbersRef}
          aria-hidden="true"
          className="w-12 shrink-0 select-none overflow-hidden border-r bg-muted/30 py-5 pr-3 text-right font-mono text-xs leading-6 text-muted-foreground/60"
        >
          {lines.map((_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>

        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onScroll={handleScroll}
          spellCheck={false}
          aria-label="Markdown editor"
          className="min-w-0 flex-1 resize-none bg-transparent p-5 font-mono text-[13px] leading-6 outline-none placeholder:text-muted-foreground/50"
          placeholder="Start writing Markdown..."
        />
      </div>

      <div className="flex h-8 shrink-0 items-center justify-between border-t px-4 text-[11px] text-muted-foreground">
        <span>Markdown</span>
        <span>{lines.length} lines</span>
      </div>
    </div>
  );
}