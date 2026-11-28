"use client";

import { documentStore } from "@/store/documentStore";

export default function UploadProgress() {
  const { uploading, uploadProgress, uploadStatus, uploadFileName } = documentStore();

  if (!uploading && uploadStatus !== "success") return null;

  return (
    <div className="fixed top-5 right-5 z-[9999] w-80 rounded-xl border border-zinc-700 bg-zinc-900 p-4 shadow-2xl">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-semibold text-white">
          {uploadStatus === "success"
            ? "Upload complete"
            : uploadStatus === "processing"
              ? "Processing document..."
              : "Uploading document..."}
        </p>

        <span className="text-sm font-semibold text-blue-400">
          {uploadStatus === "success" ? "100%" : `${uploadProgress}%`}
        </span>
      </div>

      <p className="mb-3 truncate text-xs text-zinc-400">{uploadFileName}</p>

      <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-700">
        <div
          className="h-full rounded-full bg-blue-500 transition-all duration-200"
          style={{ width: `${uploadProgress}%` }}
        />
      </div>

      <p className="mt-3 text-xs text-zinc-400">
        {uploadStatus === "success"
          ? "Your document is ready."
          : uploadStatus === "processing"
            ? "Please wait while AI processes your PDF."
            : "You can continue using DocMind AI."}
      </p>
    </div>
  );
}
