"use client";

import type { Component } from "@/types";
import {
  type ComponentRenderHelpers,
  getManifestByType,
} from "@/lib/quizComponents";

export interface ComponentRendererProps {
  component: Component;
  selectedComponentId?: string;
  editingComponentId?: string;
  isEditable?: boolean;
  onTextChange?: (componentId: string, text: string) => void;
}

export function ComponentRenderer({
  component,
  selectedComponentId,
  editingComponentId,
  isEditable = false,
  onTextChange,
}: ComponentRendererProps) {
  const manifest = getManifestByType(component.type);

  if (!manifest) {
    return null;
  }

  const helpers: ComponentRenderHelpers = {
    isEditable,
    selectedComponentId,
    editingComponentId,
    onTextChange,
  };

  return manifest.render({
    component,
    helpers,
  });
}
