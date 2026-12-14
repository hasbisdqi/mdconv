"use client";

import { useState } from "react";
import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "@/components/ui/resizable";
import { TooltipProvider } from "@/components/ui/tooltip";
import {
  CustomCssConfig,
  exportPreviewAsHTML,
  printPreviewAsPDF,
  resolveDocumentCss,
  resolveExportHtmlCss,
} from "@/lib/utils/markdown-exporter";
import { EditorHeader } from "@/components/editor-header";
import { MarkdownEditorPane } from "@/components/markdown-editor-pane";
import { MarkdownPreviewPane } from "@/components/markdown-preview-pane";
import { CssCustomizerModal } from "./css-customizer-dialog";

const PREVIEW_ELEMENT_ID = "markdown-preview";

const initialMarkdown = `
# Halo, Selamat Datang di mdconv!

Tempat Markdown berubah jadi dokumen yang lebih cakep tanpa drama.

## Kenalan Dulu

Pernah nulis dokumentasi pakai Markdown, tapi bingung gimana bikin hasilnya siap dikumpulkan atau dibagikan?

Nah, **mdconv** hadir buat bantu kamu menulis, melihat hasilnya, dan mengubah Markdown jadi dokumen yang siap pakai.

## Apa Saja yang Bisa Dilakukan?

- Live Preview - nulis sambil lihat hasilnya.
- Export PDF - siap cetak atau kumpul tugas.
- Export HTML - buat dibagikan ke mana saja.
- GitHub Flavored Markdown - tabel, checklist, code block, dan lainnya.

## Sedikit Contoh

| Fitur | Status |
|---|---|
| Markdown Editor | Beres! |
| Live Preview | Beres! |
| Export PDF | Beres! |
| Export HTML | Beres! |

## Coba Sedikit Kode

\`\`\`javascript
function hello() {
  console.log("Hello from mdconv!");
}

hello();
\`\`\`

> Tulis dulu, rapikan kemudian. Biar ide nggak berhenti cuma karena format dokumen.

---

**Made with mdconv.**

*Less formatting, more creating.*
`;

export default function MarkdownEditor() {
  const [markdown, setMarkdown] = useState(initialMarkdown);
  const [copied, setCopied] = useState(false);
  const [cssConfig, setCssConfig] = useState<CustomCssConfig>({
    preset: "default",
    customCss: "",
  });
  const [cssModalOpen, setCssModalOpen] = useState(false);

  const resolvedCss = resolveDocumentCss(cssConfig);

  const handleCopyMarkdown = async () => {
    await navigator.clipboard.writeText(markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <TooltipProvider>
      <main className="flex h-screen flex-col overflow-hidden bg-background text-foreground">
        <EditorHeader
          copied={copied}
          onCopy={handleCopyMarkdown}
          onOpenCssCustomizer={() => setCssModalOpen(true)}
          onExportHTML={() =>
            exportPreviewAsHTML(PREVIEW_ELEMENT_ID, resolveExportHtmlCss(cssConfig))
          }
          onExportPDF={printPreviewAsPDF}
        />

        <ResizablePanelGroup
          orientation="horizontal"
          className="min-h-0 flex-1"
        >
          <ResizablePanel defaultSize={50} minSize={200} className="min-w-0">
            <MarkdownEditorPane value={markdown} onChange={setMarkdown} />
          </ResizablePanel>

          <ResizableHandle withHandle />

          <ResizablePanel defaultSize={50} minSize={300} className="min-w-0">
            <MarkdownPreviewPane
              markdown={markdown}
              previewId={PREVIEW_ELEMENT_ID}
              customCss={resolvedCss}
            />
          </ResizablePanel>
        </ResizablePanelGroup>
        <CssCustomizerModal
          open={cssModalOpen}
          onClose={() => setCssModalOpen(false)}
          config={cssConfig}
          onChange={setCssConfig}
        />
      </main>
    </TooltipProvider>
  );
}