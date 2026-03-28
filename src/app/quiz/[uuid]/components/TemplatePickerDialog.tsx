"use client";

import { useMemo } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Loader2 } from "lucide-react";
import PhonePreview from "@/components/editor/PhonePreview";
import type { PageTemplate } from "@/types";

type TemplatePickerDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  templates: PageTemplate[];
  isProcessing?: boolean;
  title: string;
  description?: string;
  onSelect: (template: PageTemplate) => void;
};

type TemplatePreviewCardProps = {
  template: PageTemplate;
  disabled: boolean;
  onSelect: (template: PageTemplate) => void;
};

function TemplatePreviewCard({ template, disabled, onSelect }: TemplatePreviewCardProps) {
  const previewComponents = useMemo(() => template.build(), [template]);

  return (
    <button
      type="button"
      onClick={() => onSelect(template)}
      disabled={disabled}
      className="group flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-4 text-left transition hover:border-gray-400 hover:shadow disabled:cursor-not-allowed disabled:opacity-60"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-900">{template.title}</h3>
        {disabled ? <Loader2 className="h-4 w-4 animate-spin text-gray-400" /> : null}
      </div>
      <div className="rounded-3xl border border-gray-100 bg-gray-50 p-4">
        <PhonePreview
          components={previewComponents}
          background={template.background}
          scale={0.28}
          roundedCorners
          className="pointer-events-none"
        />
      </div>
    </button>
  );
}

export default function TemplatePickerDialog({
  open,
  onOpenChange,
  templates,
  isProcessing = false,
  title,
  description,
  onSelect,
}: TemplatePickerDialogProps) {
  return (
    <Dialog open={open} onOpenChange={(next) => !isProcessing && onOpenChange(next)}>
      <DialogContent className="max-w-5xl">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description ? <DialogDescription>{description}</DialogDescription> : null}
        </DialogHeader>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {templates.map((template) => (
            <TemplatePreviewCard
              key={template.id}
              template={template}
              disabled={isProcessing}
              onSelect={onSelect}
            />
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
