"use client";

import { useState } from "react";
import { Paintbrush, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    CSS_PRESETS,
    type CssPresetId,
    type CustomCssConfig,
} from "@/lib/utils/markdown-exporter";

interface CssCustomizerModalProps {
    open: boolean;
    onClose: () => void;
    config: CustomCssConfig;
    onChange: (next: CustomCssConfig) => void;
}

const SAMPLE_SNIPPET = `/* Contoh CSS kustom */
h1 {
  color: #1d4ed8;
  letter-spacing: -0.02em;
}

blockquote {
  border-left-color: #2563eb;
  font-style: italic;
}`;

export function CssCustomizerModal({
    open,
    onClose,
    config,
    onChange,
}: CssCustomizerModalProps) {
    const [draftCss, setDraftCss] = useState(config.customCss);

    if (!open) return null;

    const handleSelectPreset = (preset: CssPresetId) => {
        onChange({
            ...config,
            preset,
            customCss:
                preset === "custom" && !draftCss.trim() ? SAMPLE_SNIPPET : draftCss,
        });
        if (preset === "custom" && !draftCss.trim()) {
            setDraftCss(SAMPLE_SNIPPET);
        }
    };

    const handleApplyCss = () => {
        onChange({
            preset: draftCss.trim() ? "custom" : config.preset,
            customCss: draftCss,
        });
        onClose();
    };

    const handleReset = () => {
        setDraftCss("");
        onChange({ preset: "default", customCss: "" });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-lg rounded-xl border bg-background p-5 shadow-lg">
                <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Paintbrush className="size-4 text-primary" />
                        <h2 className="text-sm font-semibold">Custom CSS Dokumen</h2>
                    </div>
                    <Button variant="ghost" size="sm" onClick={onClose}>
                        Tutup
                    </Button>
                </div>

                {/* Preset */}
                <div className="mb-4">
                    <p className="mb-2 text-xs font-medium text-muted-foreground">
                        Preset Tampilan
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {(Object.keys(CSS_PRESETS) as Array<Exclude<CssPresetId, "custom">>).map(
                            (key) => (
                                <Button
                                    key={key}
                                    type="button"
                                    size="sm"
                                    variant={config.preset === key ? "default" : "outline"}
                                    onClick={() => handleSelectPreset(key)}
                                >
                                    {CSS_PRESETS[key].label}
                                </Button>
                            )
                        )}
                        <Button
                            type="button"
                            size="sm"
                            variant={config.preset === "custom" ? "default" : "outline"}
                            onClick={() => handleSelectPreset("custom")}
                        >
                            Custom CSS
                        </Button>
                    </div>
                </div>

                {/* Editor CSS Bebas */}
                <div className="mb-4">
                    <label
                        htmlFor="custom-css-textarea"
                        className="mb-2 block text-xs font-medium text-muted-foreground"
                    >
                        CSS Tambahan (berlaku untuk Preview, Print PDF, dan Export HTML)
                    </label>
                    <textarea
                        id="custom-css-textarea"
                        value={draftCss}
                        onChange={(e) => setDraftCss(e.target.value)}
                        rows={8}
                        spellCheck={false}
                        placeholder={SAMPLE_SNIPPET}
                        className="w-full rounded-lg border bg-muted/40 p-3 font-mono text-xs leading-5 outline-none focus:ring-2 focus:ring-ring"
                    />
                </div>

                <div className="flex items-center justify-between">
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={handleReset}
                        className="gap-1.5 text-muted-foreground"
                    >
                        <RotateCcw className="size-3.5" />
                        Reset
                    </Button>

                    <div className="flex gap-2">
                        <Button type="button" variant="outline" size="sm" onClick={onClose}>
                            Batal
                        </Button>
                        <Button type="button" size="sm" onClick={handleApplyCss}>
                            Terapkan
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}