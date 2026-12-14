import DOMPurify from "dompurify";

export type CssPresetId = "default" | "minimal" | "serif" | "custom";

export interface CustomCssConfig {
    preset: CssPresetId;
    customCss: string;
}

export const CSS_PRESETS: Record<
    Exclude<CssPresetId, "custom">,
    {
        label: string;
        light: {
            font: string;
            text: string;
            accent: string;
            surface: string;
            surfaceText: string;
            border: string;
        };
        dark: {
            font: string;
            text: string;
            accent: string;
            surface: string;
            surfaceText: string;
            border: string;
        };
    }
> = {
    default: {
        label: "Default",
        light: {
            font: "Arial, sans-serif",
            text: "#242424",
            accent: "#2563eb",
            surface: "#f5f5f5",
            surfaceText: "#18181b",
            border: "#dddddd",
        },
        dark: {
            font: "Arial, sans-serif",
            text: "#e4e4e7",
            accent: "#60a5fa",
            surface: "#27272a",
            surfaceText: "#f4f4f5",
            border: "#3f3f46",
        },
    },
    minimal: {
        label: "Minimal Clean",
        light: {
            font: "Inter, system-ui, sans-serif",
            text: "#18181b",
            accent: "#0f172a",
            surface: "#f8fafc",
            surfaceText: "#0f172a",
            border: "#e2e8f0",
        },
        dark: {
            font: "Inter, system-ui, sans-serif",
            text: "#f4f4f5",
            accent: "#93c5fd",
            surface: "#1e293b",
            surfaceText: "#f8fafc",
            border: "#334155",
        },
    },
    serif: {
        label: "Editorial Serif",
        light: {
            font: 'Georgia, "Times New Roman", serif',
            text: "#1f2937",
            accent: "#7c2d12",
            surface: "#f5f5f4",
            surfaceText: "#1c1917",
            border: "#e7e5e4",
        },
        dark: {
            font: 'Georgia, "Times New Roman", serif',
            text: "#e7e5e4",
            accent: "#fdba74",
            surface: "#292524",
            surfaceText: "#fafaf9",
            border: "#44403c",
        },
    },
};

function buildPaletteCss(
    selector: string,
    p: {
        font: string;
        text: string;
        accent: string;
        surface: string;
        surfaceText: string;
        border: string;
    }
): string {
    return `
    ${selector} {
      font-family: ${p.font};
      color: ${p.text};
    }
    ${selector} p,
    ${selector} li,
    ${selector} td {
      color: ${p.text};
    }
    ${selector} code {
      color: ${p.surfaceText};
    }
    ${selector} pre {
      background-color: ${p.surface};
      color: ${p.surfaceText};
    }
    ${selector} pre code {
      background-color: transparent;
      color: ${p.surfaceText};
    }
    ${selector} :not(pre) > code {
      background-color: ${p.surface};
      color: ${p.surfaceText};
      padding: 2px 5px;
      border-radius: 4px;
    }
    ${selector} a {
      color: ${p.accent};
    }
    ${selector} th {
      background-color: ${p.surface};
      color: ${p.surfaceText};
    }
    ${selector} table,
    ${selector} th,
    ${selector} td,
    ${selector} hr {
      border-color: ${p.border};
    }
  `;
}

export function resolveDocumentCss(config: CustomCssConfig): string {
    const presetKey = config.preset === "custom" ? "default" : config.preset;
    const preset = CSS_PRESETS[presetKey];

    const lightCss = buildPaletteCss("#markdown-preview", preset.light);
    const darkCss = buildPaletteCss(".dark #markdown-preview", preset.dark);

    return `
    ${lightCss}
    ${darkCss}
    ${config.customCss}
  `;
}

export function resolveExportHtmlCss(config: CustomCssConfig): string {
    const presetKey = config.preset === "custom" ? "default" : config.preset;
    const p = CSS_PRESETS[presetKey].light;

    const baseCss = `
    body {
      font-family: ${p.font};
      max-width: 850px;
      margin: 50px auto;
      padding: 0 24px;
      line-height: 1.7;
      color: ${p.text};
    }
    h1, h2, h3 { line-height: 1.3; margin-top: 1.5em; }
    h1 { border-bottom: 1px solid ${p.border}; padding-bottom: 12px; }
    table { border-collapse: collapse; width: 100%; }
    th, td { border: 1px solid ${p.border}; padding: 10px; text-align: left; }
    th { background: ${p.surface}; color: ${p.surfaceText}; }
    blockquote { border-left: 4px solid ${p.border}; margin: 0; padding: 4px 16px; color: #666; }
    pre { background: ${p.surface}; padding: 16px; border-radius: 8px; overflow-x: auto; }
    code { font-family: monospace; }
    :not(pre) > code { background: ${p.surface}; padding: 2px 5px; border-radius: 4px; }
    img { max-width: 100%; height: auto; }
    a { color: ${p.accent}; }
    hr { border: 0; border-top: 1px solid ${p.border}; margin: 24px 0; }
    @media print {
      body { margin: 0; padding: 0; }
    }
  `;

    const normalizedCustomCss = config.customCss.replaceAll(
        "#markdown-preview",
        "body"
    );

    return `${baseCss}\n${normalizedCustomCss}`;
}

export function urlTransform(url: string, key: string): string {
    if (key !== "href" && key !== "src") return "";

    try {
        const parsed = new URL(url, window.location.origin);
        const allowed =
            key === "href" ? ["http:", "https:", "mailto:"] : ["http:", "https:"];

        return allowed.includes(parsed.protocol) ? url : "";
    } catch {
        return "";
    }
}

export function exportPreviewAsHTML(
    previewElementId = "markdown-preview",
    styleContent = ""
): void {
    const preview = document.getElementById(previewElementId);
    if (!preview) return;

    const safeHTML = DOMPurify.sanitize(preview.innerHTML, {
        USE_PROFILES: { html: true },
        FORBID_TAGS: ["iframe", "object", "embed", "form", "base"],
    });

    const html = `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Dokumen Markdown</title>
<style>
${styleContent}
</style>
</head>
<body>
${safeHTML}
</body>
</html>`;

    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "document.html";
    link.click();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function printPreviewAsPDF(): void {
    window.print();
}