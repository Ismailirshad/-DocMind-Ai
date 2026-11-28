import api from "@/lib/axios";
import axios from "axios";
import toast from "react-hot-toast";
import { create } from "zustand";

interface DocumentStore {
  document: Document | null;
  loading: boolean;
  uploading: boolean;
  deletingDocumentId: string | null;
  hasFetched: boolean;
  documents: Document[];
  documentCount: number;
  indexedPages: number;
  categories: string[];
  currentPage: number;
  totalPages: number;
  uploadProgress: number;
  uploadStatus: "idle" | "uploading" | "processing" | "success";
  uploadFileName: string | null;

  uploadDocument: (FormData: FormData) => Promise<Document | undefined>;
  fetchDocuments: (page?: number, limit?: number) => Promise<void>;
  deleteDocument: (documentId: string) => Promise<boolean>;
}

interface Document {
  _id: string;
  title: string;
  category: string;
  pdfUrl: string;
  pageCount: number;
  createdAt: string;
}

interface IUploadDocumentRes {
  document: Document;
}
interface IFetchDocumentsRes {
  documents: Document[];
  docCounts: number;
  indexedPages: number;
  categories: string[];
  currentPage: number;
  totalPages: number;
}

export const documentStore = create<DocumentStore>((set, get) => ({
  document: null,
  loading: true,
  uploading: false,
  deletingDocumentId: null,
  hasFetched: false,
  documents: [],
  documentCount: 0,
  indexedPages: 0,
  categories: [],
  currentPage: 1,
  totalPages: 1,
  uploadProgress: 0,
  uploadStatus: "idle",
  uploadFileName: null,

  uploadDocument: async (formData) => {
    const file = formData.get("file") as File | null;

    set({
      uploading: true,
      hasFetched: false,
      uploadProgress: 0,
      uploadStatus: "uploading",
      uploadFileName: file?.name ?? "Document",
    });
    try {
      const res = await api.post<IUploadDocumentRes>("/api/document/upload", formData, {
        withCredentials: true,
        onUploadProgress: (event) => {
          if (!event.total) return;

          const progress = Math.round((event.loaded * 100) / event.total);

          set({
            uploadProgress: progress,
            uploadStatus: progress >= 100 ? "processing" : "uploading",
          });
        },
      });

      // Refresh documents and dashboard statistics
      await get().fetchDocuments();

      set({
        uploading: false,
        uploadProgress: 100,
        uploadStatus: "success",
      });

      toast.success("Document uploaded successfully");

      setTimeout(() => {
        set({
          uploadProgress: 0,
          uploadStatus: "idle",
          uploadFileName: null,
        });
      }, 2000);

      return res.data.document;
    } catch (error) {
      set({
        uploading: false,
        uploadStatus: "idle",
        uploadProgress: 0,
        uploadFileName: null,
      });
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message);
        console.log(error.response?.data?.message, "error in uploading documents");
      } else {
        console.error("Failed to uploading documents", error);
      }

      return undefined;
    }
  },

  fetchDocuments: async (page = 1, limit = 6) => {
    set({ loading: true });

    try {
      const res = await api.get<IFetchDocumentsRes>("/api/document/fetchdocuments", {
        withCredentials: true,
        params: { page, limit },
      });

      set({
        loading: false,
        documents: res.data.documents,
        documentCount: res.data.docCounts,
        indexedPages: res.data.indexedPages,
        categories: res.data.categories,
        currentPage: res.data.currentPage,
        totalPages: res.data.totalPages,
      });
    } catch (error) {
      set({ loading: false });

      if (axios.isAxiosError(error)) {
        console.log(error.response?.data?.message, "error in fetching documents");
      } else {
        console.error("Failed to fetch documents", error);
      }
    }
  },
  deleteDocument: async (documentId) => {
    set({ deletingDocumentId: documentId });
    try {
      await api.delete(`/api/document/${documentId}`, {
        withCredentials: true,
      });
      set({ hasFetched: false });

      await get().fetchDocuments();

      toast.success("Document deleted successfully");

      return true;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message || "Failed to delete document");

        console.error("Document deletion error:", error.response?.data);
      } else {
        console.error("Failed to delete document:", error);
        toast.error("Failed to delete document");
      }

      return false;
    } finally {
      set({ deletingDocumentId: null });
    }
  },
}));
