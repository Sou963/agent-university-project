import React, { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { FileUp, Loader2, UploadCloud } from "lucide-react";
import { toast } from "sonner";
import { documentService } from "../../services/documentService";
import { FILE_ACCEPT, MAX_FILE_SIZE } from "../../utils/constants";
import { cn, formatBytes, toErrorMessage } from "../../utils/helpers";
import Progress from "../common/Progress";

export default function FileUploader({ onUploaded }) {
  const [uploading, setUploading] = useState([]);

  const onDrop = useCallback(
    async (acceptedFiles) => {
      if (!acceptedFiles.length) return;
      setUploading(
        acceptedFiles.map((file) => ({ id: `${file.name}-${file.size}`, name: file.name, progress: 0 }))
      );

      for (const file of acceptedFiles) {
        const id = `${file.name}-${file.size}`;
        try {
          await documentService.uploadDocument(file, (progress) => {
            setUploading((current) =>
              current.map((item) => (item.id === id ? { ...item, progress } : item))
            );
          });
          toast.success(`${file.name} uploaded`);
          onUploaded?.();
        } catch (error) {
          toast.error(
            `Upload failed for ${file.name}: ${toErrorMessage(
              error,
              "Check your connection and try again."
            )}`
          );
        } finally {
          setUploading((current) => current.filter((item) => item.id !== id));
        }
      }
    },
    [onUploaded]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: FILE_ACCEPT,
    maxSize: MAX_FILE_SIZE,
    multiple: true,
    onDropRejected: (rejections) => {
      const tooLarge = rejections.some(
        (rejection) => rejection.errors.some((error) => error.code === "file-too-large")
      );
      toast.error(
        tooLarge
          ? `Files must be smaller than ${formatBytes(MAX_FILE_SIZE)}`
          : "That file type is not supported"
      );
    },
  });

  return (
    <div>
      <div
        {...getRootProps()}
        className={cn(
          "cursor-pointer rounded-2xl border-2 border-dashed p-7 text-center transition",
          isDragActive
            ? "border-accent bg-accent-soft"
            : "border-line bg-surface hover:border-accent/50 hover:bg-surface-hover"
        )}
      >
        <input {...getInputProps()} />
        <div className="mx-auto mb-3 flex size-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
          <UploadCloud className="size-5" />
        </div>
        <p className="text-[13px] font-semibold text-fg">
          {isDragActive ? "Drop files here" : "Drag & drop files here"}
        </p>
        <p className="mt-1 text-[11px] text-muted">
          or click to browse · PDF, TXT, MD, DOCX up to {formatBytes(MAX_FILE_SIZE)}
        </p>
        <p className="mt-3 text-[10px] text-faint">
          Files are sent to the backend for extraction, chunking and indexing.
        </p>
      </div>

      {uploading.length > 0 && (
        <div className="mt-3 space-y-2">
          {uploading.map((item) => (
            <div key={item.id} className="rounded-xl border border-line bg-surface p-3">
              <div className="mb-2 flex items-center gap-2">
                {item.progress < 100 ? (
                  <Loader2 className="size-3.5 spin text-accent" />
                ) : (
                  <FileUp className="size-3.5 text-success" />
                )}
                <span className="min-w-0 flex-1 truncate text-[11px] text-fg">
                  {item.name}
                </span>
                <span className="text-[10px] font-semibold text-muted">{item.progress}%</span>
              </div>
              <Progress value={item.progress} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
