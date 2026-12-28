"use client";

import { useState } from "react";
import {
  formatBytes,
  useFileUpload,
  type FileMetadata,
  type FileWithPreview,
} from "@/hooks/use-file-upload";
import {
  Alert,
  AlertContent,
  AlertDescription,
  AlertIcon,
  AlertTitle,
} from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  ImageIcon,
  TriangleAlert,
  Upload,
  XIcon,
  ZoomInIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface GalleryUploadProps {
  maxFiles?: number;
  maxSize?: number;
  accept?: string;
  multiple?: boolean;
  className?: string;
  initialFiles?: FileMetadata[];
  onFilesChange?: (files: FileWithPreview[]) => void;
}

function isGifFile(file: File | FileMetadata): boolean {
  if (file.type === "image/gif") return true;
  const name = file.name?.toLowerCase() || "";
  if (name.endsWith(".gif")) return true;
  const url = "url" in file ? String(file.url || "").toLowerCase() : "";
  return url.split("?")[0].endsWith(".gif");
}

export default function GalleryUpload({
  maxFiles = 10,
  maxSize = 10 * 1024 * 1024, // 10MB
  accept = "image/*",
  multiple = true,
  initialFiles = [],
  className,
  onFilesChange,
}: GalleryUploadProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const [
    { files, isDragging, errors },
    {
      removeFile,
      clearFiles,
      handleDragEnter,
      handleDragLeave,
      handleDragOver,
      handleDrop,
      openFileDialog,
      getInputProps,
    },
  ] = useFileUpload({
    maxFiles,
    maxSize,
    accept,
    multiple,
    initialFiles,
    onFilesChange,
  });

  const isImage = (file: File | FileMetadata) => {
    if (file.type?.startsWith("image/")) return true;
    const name = file.name?.toLowerCase() || "";
    return /\.(png|jpe?g|webp|gif|avif)$/.test(name);
  };

  return (
    <div className={cn("w-full max-w-4xl", className)}>
      {/* Upload Area */}
      <div
        className={cn(
          "relative rounded-xl border border-dashed p-6 text-center transition-colors md:p-8",
          isDragging
            ? "border-primary bg-primary/5"
            : "border-border hover:border-muted-foreground/60",
        )}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <input {...getInputProps()} className="sr-only" />

        <div className="flex flex-col items-center gap-3">
          <div
            className={cn(
              "flex size-12 items-center justify-center rounded-full border border-border",
              isDragging ? "bg-primary/10" : "bg-muted",
            )}
          >
            <ImageIcon
              className={cn(
                "size-5",
                isDragging ? "text-primary" : "text-muted-foreground",
              )}
            />
          </div>

          <div className="space-y-1">
            <h3 className="font-serif text-lg font-semibold">
              {multiple ? "Upload images & GIFs" : "Upload an image or GIF"}
            </h3>
            <p className="text-xs text-muted-foreground">
              Drag and drop here or click to browse
            </p>
            <p className="text-[11px] text-muted-foreground">
              PNG, JPG, WEBP, GIF up to {formatBytes(maxSize)} each
              {Number.isFinite(maxFiles) ? ` (max ${maxFiles} files)` : ""}
            </p>
          </div>

          <Button type="button" onClick={openFileDialog} size="sm">
            <Upload data-icon="inline-start" className="size-3.5" />
            {multiple ? "Select files" : "Select file"}
          </Button>
        </div>
      </div>

      {/* Gallery Stats */}
      {files.length > 0 && (
        <div className="mt-5 flex items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider">
              {multiple ? "Gallery" : "Selected"} ({files.length}
              {Number.isFinite(maxFiles) ? `/${maxFiles}` : ""})
            </h4>
            <div className="text-[11px] text-muted-foreground">
              Total:{" "}
              {formatBytes(
                files.reduce((acc, file) => acc + (file.file.size || 0), 0),
              )}
            </div>
          </div>
          <Button
            type="button"
            onClick={clearFiles}
            variant="outline"
            size="sm"
            className="h-8 px-3 text-[11px]"
          >
            Clear all
          </Button>
        </div>
      )}

      {/* Image Grid */}
      {files.length > 0 && (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {files.map((fileItem) => {
            const gif = isGifFile(fileItem.file);
            const isPreviewable = isImage(fileItem.file);

            return (
              <div
                key={fileItem.id}
                className="group relative aspect-square overflow-hidden rounded-lg border border-border bg-background"
              >
                {isPreviewable && fileItem.preview ? (
                  <img
                    src={fileItem.preview}
                    alt={fileItem.file.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-muted">
                    <ImageIcon className="size-8 text-muted-foreground" />
                  </div>
                )}

                {gif && (
                  <span className="absolute left-1.5 top-1.5 rounded-full bg-[#b88a3e] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-black">
                    GIF
                  </span>
                )}

                {/* Overlay */}
                <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/60 opacity-0 transition-opacity group-hover:opacity-100">
                  {fileItem.preview && (
                    <Button
                      type="button"
                      onClick={() => setSelectedImage(fileItem.preview!)}
                      variant="secondary"
                      size="icon"
                      className="size-8 rounded-full"
                      title="Preview"
                    >
                      <ZoomInIcon className="size-4" />
                    </Button>
                  )}

                  <Button
                    type="button"
                    onClick={() => removeFile(fileItem.id)}
                    variant="secondary"
                    size="icon"
                    className="size-8 rounded-full"
                    title="Remove"
                  >
                    <XIcon className="size-4" />
                  </Button>
                </div>

                {/* File Info */}
                <div className="absolute bottom-0 left-0 right-0 bg-black/80 p-1.5 text-white opacity-0 transition-opacity group-hover:opacity-100">
                  <p className="truncate text-[10px] font-medium">
                    {fileItem.file.name}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Error Messages */}
      {errors.length > 0 && (
        <Alert variant="destructive" className="mt-5">
          <AlertIcon>
            <TriangleAlert />
          </AlertIcon>
          <AlertContent>
            <AlertTitle>File upload error(s)</AlertTitle>
            <AlertDescription>
              {errors.map((error, index) => (
                <p key={index} className="last:mb-0">
                  {error}
                </p>
              ))}
            </AlertDescription>
          </AlertContent>
        </Alert>
      )}

      {/* Image Preview Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-background/95 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-h-full max-w-full"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedImage}
              alt="Preview"
              className="max-h-[85vh] max-w-full rounded-lg border border-border object-contain"
            />
            <Button
              type="button"
              onClick={() => setSelectedImage(null)}
              variant="secondary"
              size="icon"
              className="absolute right-2 top-2 size-8 rounded-full p-0"
            >
              <XIcon className="size-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
