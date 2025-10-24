"use client";

import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { FileUp, Loader2, X } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type ImageUploaderProps = {
  onFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onClassify: () => void;
  onReset: () => void;
  imagePreview: string | null;
  isLoading: boolean;
  hasResult: boolean;
};

export function ImageUploader({
  onFileChange,
  onClassify,
  onReset,
  imagePreview,
  isLoading,
  hasResult,
}: ImageUploaderProps) {
  const [isDragging, setIsDragging] = React.useState(false);

  const handleDragEnter = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };
  const handleDragLeave = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };
  const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault(); // Necessary to allow dropping
  };
  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      // Create a synthetic event to pass to onFileChange
      const syntheticEvent = {
        target: { files: e.dataTransfer.files },
      } as unknown as React.ChangeEvent<HTMLInputElement>;
      onFileChange(syntheticEvent);
    }
  };

  return (
    <Card>
      <CardContent className="p-6">
        <div className="space-y-4">
          {!imagePreview ? (
            <label
              htmlFor="file-upload"
              onDragEnter={handleDragEnter}
              onDragLeave={handleDragLeave}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              className={cn(
                "flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-background hover:bg-secondary transition-colors",
                isDragging ? "border-primary" : "border-border"
              )}
            >
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <FileUp className="w-10 h-10 mb-3 text-muted-foreground" />
                <p className="mb-2 text-sm text-muted-foreground">
                  <span className="font-semibold">Click to upload</span> or drag and drop
                </p>
                <p className="text-xs text-muted-foreground">PNG, JPG, or JPEG</p>
              </div>
              <input
                id="file-upload"
                type="file"
                className="hidden"
                onChange={onFileChange}
                accept="image/png, image/jpeg, image/jpg"
                disabled={isLoading}
              />
            </label>
          ) : (
            <div className="relative w-full h-64">
              <Image
                src={imagePreview}
                alt="Uploaded skin lesion"
                fill
                className="object-contain rounded-lg"
              />
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-2 right-2 bg-background/50 hover:bg-background/80 rounded-full"
                onClick={onReset}
                disabled={isLoading}
              >
                <X className="h-4 w-4" />
                <span className="sr-only">Remove image</span>
              </Button>
            </div>
          )}

          <div className="flex justify-center">
            {hasResult ? (
              <Button onClick={onReset} size="lg" className="w-full md:w-auto">
                Analyze Another Image
              </Button>
            ) : (
              <Button
                onClick={onClassify}
                disabled={!imagePreview || isLoading}
                size="lg"
                className="w-full md:w-auto"
              >
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isLoading ? "Analyzing..." : "Analyze Image"}
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
