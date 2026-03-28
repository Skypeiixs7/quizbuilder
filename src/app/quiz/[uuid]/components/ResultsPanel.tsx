"use client";

import { useCallback, useEffect, useState } from "react";
import { useMutation } from "convex/react";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { api } from "../../../../../convex/_generated/api";
import type { Id } from "../../../../../convex/_generated/dataModel";
import type { PageTemplate, ResultEntity } from "@/types";
import TemplatePickerDialog from "./TemplatePickerDialog";
import { useTemplates } from "@/hooks/useTemplates";

const DISPLAY_NAME = (index: number) => `Result ${index + 1}`;

type ResultsPanelProps = {
  quizId: Id<"quiz">;
  results: ResultEntity[];
  activeIndex: number;
  onSelectResult: (index: number) => void;
  onDeleteResult: (result: ResultEntity) => void;
  deletingResultId: Id<"results"> | null;
};

export default function ResultsPanel({
  quizId,
  results,
  activeIndex,
  onSelectResult,
  onDeleteResult,
  deletingResultId,
}: ResultsPanelProps) {
  const createResult = useMutation(api.quiz.createResult);
  const setResultComponents = useMutation(api.quiz.setResultComponents);

  const [isCreating, setIsCreating] = useState(false);
  const [pendingResultId, setPendingResultId] =
    useState<Id<"results"> | null>(null);
  const [isTemplateDialogOpen, setIsTemplateDialogOpen] = useState(false);

  const templates = useTemplates("result");

  const handleTemplateSelected = useCallback(
    async (template: PageTemplate) => {
      setIsCreating(true);
      try {
        const resultId = await createResult({
          quizId,
          pageName: template.pageName,
          background: template.background,
        });

        const components = template.build();
        if (components.length > 0) {
          await setResultComponents({ id: resultId, components });
        }

        setPendingResultId(resultId);
        toast.success("Result page created from template");
        setIsTemplateDialogOpen(false);
      } catch (error) {
        console.error("Failed to create result page from template", error);
        toast.error("Failed to create result page from template");
      } finally {
        setIsCreating(false);
      }
    },
    [createResult, quizId, setResultComponents],
  );

  useEffect(() => {
    if (!pendingResultId) return;
    const index = results.findIndex(
      (result) => result._id === pendingResultId,
    );
    if (index !== -1) {
      onSelectResult(index);
      setPendingResultId(null);
    }
  }, [onSelectResult, pendingResultId, results]);

  return (
    <div className="flex w-72 min-w-[18rem] flex-shrink-0 flex-col">
      <Card className="flex min-h-0 flex-1 flex-col">
        <CardHeader className="border-b py-3">
          <CardTitle className="text-sm font-semibold text-gray-700">
            Result Pages
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 min-h-0 overflow-y-auto py-4">
          {results.length === 0 ? (
            <p className="text-sm text-gray-500">
              No result pages yet. Use the button below to add one.
            </p>
          ) : (
            <div className="space-y-2">
              {results.map((result, index) => {
                const name = result.pageName?.trim() ?? "";
                const label =
                  name.length > 0 ? name : DISPLAY_NAME(index);
                const isActive = index === activeIndex;
                const componentsCount = result.components?.length ?? 0;

                return (
                  <div
                    key={result._id}
                    role="button"
                    tabIndex={0}
                    onClick={() => onSelectResult(index)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        onSelectResult(index);
                      }
                    }}
                    className={`flex w-full items-center justify-between rounded-md border px-3 py-2 text-left text-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 ${
                      isActive
                        ? "border-purple-500 bg-purple-50 text-purple-700"
                        : "border-transparent bg-gray-50 text-gray-700 hover:border-purple-300 hover:bg-purple-50"
                    }`}
                  >
                    <div className="flex flex-col">
                      <span className="font-medium">{label}</span>
                      <span className="text-xs text-gray-500">
                        {componentsCount} component
                        {componentsCount === 1 ? "" : "s"}
                      </span>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 text-gray-400 hover:text-red-600"
                      onClick={(event) => {
                        event.stopPropagation();
                        onDeleteResult(result);
                      }}
                      disabled={
                        deletingResultId !== null &&
                        deletingResultId === result._id
                      }
                    >
                      {deletingResultId !== null &&
                      deletingResultId === result._id ? (
                        <Loader2 className="h-3 w-3 animate-spin" />
                      ) : (
                        <Trash2 className="h-3 w-3" />
                      )}
                    </Button>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
        <CardFooter className="border-t px-4 py-3">
          <Button
            onClick={() => setIsTemplateDialogOpen(true)}
            disabled={isCreating}
            className="w-full gap-2"
          >
            {isCreating ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Plus className="h-4 w-4" />
            )}
            Create Result
          </Button>
        </CardFooter>
      </Card>
      <TemplatePickerDialog
        open={isTemplateDialogOpen}
        onOpenChange={setIsTemplateDialogOpen}
        templates={templates}
        isProcessing={isCreating}
        title="Select a Result Template"
        onSelect={(template) => void handleTemplateSelected(template)}
      />
    </div>
  );
}
