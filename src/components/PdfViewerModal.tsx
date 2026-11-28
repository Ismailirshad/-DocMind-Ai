"use client";

import { LuDownload, LuX } from "react-icons/lu";

interface IDocument {
  title: string;
  pageCount: number;
  createdAt: string;
  pdfUrl: string;
}

interface IPdfViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  document: IDocument | null;
}

export default function PdfViewerModal({ isOpen, onClose, document }: IPdfViewerModalProps) {
  if (!isOpen || !document) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="flex h-[92vh] w-[95vw] flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-800 px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold text-white">{document.title}</h2>

            <p className="text-sm text-zinc-400">
              {document.pageCount} Pages • {new Date(document.createdAt).toLocaleDateString()}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={document.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg p-2 transition hover:bg-zinc-800"
            >
              <LuDownload size={20} />
            </a>

            <button onClick={onClose} className="rounded-lg p-2 transition hover:bg-red-600">
              <LuX size={20} />
            </button>
          </div>
        </div>

        {/* PDF Viewer */}
        <div className={isOpen ? "block h-[80vh]" : "hidden"}>
          <iframe src={document.pdfUrl} className="h-full w-full border-0" />
        </div>
      </div>
    </div>
  );
}
