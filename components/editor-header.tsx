
"use client";

import {
    FileText,
    Download,
    FileCode,
    Copy,
    Check,
    Paintbrush,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";

interface EditorHeaderProps {
    copied: boolean;
    onCopy: () => void;
    onOpenCssCustomizer: () => void;
    onExportHTML: () => void;
    onExportPDF: () => void;
}

export function EditorHeader({
    copied,
    onCopy,
    onOpenCssCustomizer,
    onExportHTML,
    onExportPDF,
}: EditorHeaderProps) {
    return (
        <header className="flex h-14 shrink-0 items-center justify-between border-b px-4 sm:px-5">
            <div className="flex min-w-0 items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <FileText className="size-4" />
                </div>

                <div className="min-w-0">
                    <h1 className="truncate text-base font-bold tracking-tight">
                        mdconv
                    </h1>
                    <p className="hidden text-[11px] text-muted-foreground sm:block">
                        Markdown to Document Converter
                    </p>
                </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
                <Tooltip>
                    <TooltipTrigger
                        render={
                            <Button variant="outline" size="icon" onClick={onCopy}>
                                {copied ? (
                                    <Check className="size-4" />
                                ) : (
                                    <Copy className="size-4" />
                                )}
                            </Button>
                        }
                    />
                    <TooltipContent>
                        {copied ? "Copied" : "Copy Markdown"}
                    </TooltipContent>
                </Tooltip>

                <Tooltip>
                    <TooltipTrigger
                        render={
                            <Button
                                variant="outline"
                                size="icon"
                                onClick={onOpenCssCustomizer}
                                aria-label="Custom CSS"
                            >
                                <Paintbrush className="size-4" />
                            </Button>
                        }
                    />
                    <TooltipContent>Custom CSS</TooltipContent>
                </Tooltip>

                <Separator orientation="vertical" className="mx-1 h-6" />

                <Button
                    variant="outline"
                    size="sm"
                    onClick={onExportHTML}
                    className="gap-2"
                >
                    <FileCode className="size-4" />
                    <span className="hidden sm:inline">Export HTML</span>
                </Button>

                <Button
                    size="sm"
                    onClick={onExportPDF}
                    className="gap-2"
                >
                    <Download className="size-4" />
                    <span className="hidden sm:inline">Export PDF</span>
                </Button>
            </div>
        </header>
    );
}
