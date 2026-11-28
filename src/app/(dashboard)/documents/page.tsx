"use client";
import Documents from "@/components/Documents";
import Pagination from "@/components/Pagination";
import DocumentsSkeleton from "@/components/skeltones/DocumentsSkeleton";
import { chatStore } from "@/store/chatStore";
import { documentStore } from "@/store/documentStore";
import { userStore } from "@/store/userStore";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { LuFileUp } from "react-icons/lu";

interface IDocumentData {
  title: string;
  category: string;
  file: File | null;
}

export default function DocumentsPage() {
  const [documentData, setDocumentData] = useState<IDocumentData>({
    title: "",
    category: "",
    file: null,
  });
  const [showNewCategory, setShowNewCategory] = useState(false);
  const [searchDoc, setSearchDoc] = useState("");

  const {
    uploadDocument,
    loading,
    uploading,
    documentCount,
    fetchDocuments,
    documents,
    indexedPages,
    categories,
    currentPage,
    totalPages,
  } = documentStore();
  const { chatCount } = chatStore();
  const { user, loading: userLoading } = userStore();

  const router = useRouter();

  const LIMIT = 6;

  useEffect(() => {
    if (!userLoading && user) {
      fetchDocuments(1, LIMIT);
    }
  }, [userLoading, user, fetchDocuments]);

  const handleUpload = async () => {
    if (!documentData.title.trim() || !documentData.category.trim() || !documentData.file) {
      toast.error("Please fill all the fileds");
      return;
    }
    if (documentData.file.type !== "application/pdf") {
      toast.error("Only PDF files are allowed");
      return;
    }
    const formData = new FormData();
    formData.append("title", documentData.title);
    formData.append("category", documentData.category);
    formData.append("file", documentData.file);
    const document = await uploadDocument(formData);

    if (!document) {
      toast.error("Failed to upload document");
      return;
    }

    setDocumentData({
      title: "",
      category: "",
      file: null,
    });

    setShowNewCategory(false);
    router.push(`/?documentId=${document._id}`);
  };

  const displayDocuments = documents.filter((doc) =>
    doc.title.toLowerCase().includes(searchDoc.trim().toLowerCase()),
  );

  if (loading) return <DocumentsSkeleton />;
  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl bg-black px-6 py-6 text-sm text-white md:text-base lg:px-8">
      {/* Header */}
      <div className="mb-10 px-10 sm:px-18 lg:px-0">
        <h1 className="text-2xl font-bold sm:text-4xl">Documents</h1>
        <p className="mt-2 text-sm text-zinc-400 sm:text-base">
          Upload, organize, and explore your documents with AI
        </p>
      </div>

      {/* Search */}
      <div className="relative mb-8 w-full max-w-2xl">
        <span className="absolute top-1/2 left-4 -translate-y-1/2 text-zinc-500">🔍</span>

        <input
          type="text"
          value={searchDoc}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchDoc(e.target.value)}
          placeholder="Search documents..."
          className="w-full rounded-xl border border-zinc-800 bg-zinc-900 py-3 pr-4 pl-12 text-sm outline-none focus:border-blue-500 sm:py-4 md:text-base"
        />
      </div>

      {!searchDoc && (
        <>
          <div className="mb-10 rounded-3xl border-2 border-dashed border-zinc-700 bg-zinc-950 p-4 transition hover:border-blue-500 sm:p-6 lg:p-8">
            <input
              id="pdf-upload"
              type="file"
              accept=".pdf"
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setDocumentData({
                  ...documentData,
                  file: e.target.files?.[0] ?? null,
                })
              }
              className="hidden"
            />

            <label
              htmlFor="pdf-upload"
              className="mt-8 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-zinc-700 bg-zinc-900/60 px-4 py-10 transition hover:border-blue-500 hover:bg-zinc-900"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600/15 text-blue-500">
                <LuFileUp size={34} />
              </div>

              <h3 className="mt-4 text-lg font-semibold">Click to upload PDF</h3>

              <p className="mt-1 text-sm text-zinc-400">Drag & drop or browse your files</p>

              <span className="mt-3 rounded-full bg-zinc-800 px-4 py-1 text-xs text-zinc-400">
                PDF only
              </span>
            </label>

            {/* Selected File */}
            {documentData.file && (
              <div className="mt-4 flex items-center justify-center gap-3">
                <span className="text-2xl">📄</span>

                <div>
                  <p className="font-medium">{documentData.file.name}</p>

                  <p className="text-xs text-zinc-500">
                    {(documentData.file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              </div>
            )}

            {/* Form Row */}
            <div className="mx-auto w-full max-w-2xl p-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {/* Document Title */}
                <input
                  type="text"
                  placeholder="Document Title"
                  value={documentData.title}
                  onChange={(e) =>
                    setDocumentData((prev) => ({
                      ...prev,
                      title: e.target.value,
                    }))
                  }
                  className="w-full min-w-0 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 outline-none focus:border-blue-500"
                />

                {/* Existing Category Select */}
                {!showNewCategory && (
                  <select
                    value={documentData.category}
                    onChange={(e) => {
                      if (e.target.value === "custom") {
                        setShowNewCategory(true);

                        setDocumentData((prev) => ({
                          ...prev,
                          category: "",
                        }));
                        return;
                      }

                      setDocumentData((prev) => ({
                        ...prev,
                        category: e.target.value,
                      }));
                    }}
                    className="w-full min-w-0 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 outline-none focus:border-blue-500"
                  >
                    <option value="">Category</option>

                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}

                    <option value="custom">+ New Category</option>
                  </select>
                )}

                {/* New Category Input */}
                {showNewCategory && (
                  <input
                    type="text"
                    value={documentData.category}
                    onChange={(e) =>
                      setDocumentData((prev) => ({
                        ...prev,
                        category: e.target.value,
                      }))
                    }
                    placeholder="Category Name"
                    autoFocus
                    className="w-full min-w-0 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 outline-none focus:border-blue-500"
                  />
                )}

                {/* Existing Upload Button */}
                <button
                  onClick={handleUpload}
                  disabled={uploading}
                  className="col-span-full w-full max-w-[250px] justify-self-center rounded-xl bg-blue-600 px-4 py-3 text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {uploading ? "Uploading..." : "Upload"}
                </button>
              </div>
            </div>
          </div>

          <div className="mx-auto mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5 lg:gap-6">
            {/* Documents */}
            <div className="group relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-gradient-to-br from-zinc-900 via-zinc-900 to-zinc-950 p-5 shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/5 sm:p-6">
              {/* Glow */}
              <div className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-blue-500/10 blur-3xl transition-all duration-500 group-hover:bg-blue-500/20" />

              <div className="relative flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-zinc-400">Documents</p>

                  <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
                    {documentCount}
                  </h2>

                  <p className="mt-1 text-xs text-zinc-500">Uploaded documents</p>
                </div>

                {/* Icon */}
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400 transition-transform duration-300 group-hover:scale-105 sm:h-14 sm:w-14">
                  <svg
                    className="h-6 w-6 sm:h-7 sm:w-7"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.7"
                      d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.7"
                      d="M14 2v6h6M8 13h8M8 17h5"
                    />
                  </svg>
                </div>
              </div>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-blue-500 transition-all duration-500 group-hover:w-full" />
            </div>

            {/* Pages Indexed */}
            <div className="group relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-gradient-to-br from-zinc-900 via-zinc-900 to-zinc-950 p-5 shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-500/5 sm:p-6">
              {/* Glow */}
              <div className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-emerald-500/10 blur-3xl transition-all duration-500 group-hover:bg-emerald-500/20" />

              <div className="relative flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-zinc-400">Pages Indexed</p>

                  <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
                    {indexedPages}
                  </h2>

                  <p className="mt-1 text-xs text-zinc-500">Pages processed by AI</p>
                </div>

                {/* Icon */}
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 transition-transform duration-300 group-hover:scale-105 sm:h-14 sm:w-14">
                  <svg
                    className="h-6 w-6 sm:h-7 sm:w-7"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.7"
                      d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6Z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.7"
                      d="M8 8h8M8 12h8M8 16h5"
                    />
                  </svg>
                </div>
              </div>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-emerald-500 transition-all duration-500 group-hover:w-full" />
            </div>

            {/* AI Chats */}
            <div className="group relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-gradient-to-br from-zinc-900 via-zinc-900 to-zinc-950 p-5 shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/40 hover:shadow-xl hover:shadow-violet-500/5 sm:p-6">
              {/* Glow */}
              <div className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-violet-500/10 blur-3xl transition-all duration-500 group-hover:bg-violet-500/20" />

              <div className="relative flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-zinc-400">AI Chats</p>

                  <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
                    {chatCount}
                  </h2>

                  <p className="mt-1 text-xs text-zinc-500">Conversations with AI</p>
                </div>

                {/* Icon */}
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-violet-500/20 bg-violet-500/10 text-violet-400 transition-transform duration-300 group-hover:scale-105 sm:h-14 sm:w-14">
                  <svg
                    className="h-6 w-6 sm:h-7 sm:w-7"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.7"
                      d="M21 11.5a8.38 8.38 0 0 1-9 8.5 9.6 9.6 0 0 1-4-.8L3 21l1.8-4.2A8.2 8.2 0 0 1 3 11.5 8.5 8.5 0 0 1 12 3a8.5 8.5 0 0 1 9 8.5Z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeWidth="1.7"
                      d="M8 11h.01M12 11h.01M16 11h.01"
                    />
                  </svg>
                </div>
              </div>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-violet-500 transition-all duration-500 group-hover:w-full" />
            </div>
          </div>
        </>
      )}

      {/* Documents */}
      <div>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Recent Documents</h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
          {!loading && displayDocuments.length === 0 ? (
            <div className="col-span-full flex flex-col items-center justify-center rounded-2xl border border-zinc-800 bg-zinc-900 py-16">
              <div className="mb-4 text-6xl">🔍</div>

              <h2 className="text-2xl font-semibold">
                {searchDoc ? "No documents found" : "No documents yet"}
              </h2>

              <p className="mt-2 text-center text-zinc-400">
                {searchDoc
                  ? `No documents match "${searchDoc}".`
                  : "Upload your first PDF document to get started."}
              </p>
            </div>
          ) : (
            displayDocuments.map((doc) => <Documents key={doc._id} doc={doc} />)
          )}
        </div>
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={(page) => fetchDocuments(page, LIMIT)}
        />
      </div>
    </main>
  );
}
