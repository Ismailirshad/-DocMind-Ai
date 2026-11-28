import { protectRoute } from "@/lib/auth";
import connectDB from "@/lib/db";
import Document from "@/models/Document";
import mongoose from "mongoose";

interface DocumentItem {
  _id: mongoose.Types.ObjectId;
  title: string;
  pageCount: number;
  createdAt: Date;
  pdfUrl: string;
  category: string;
}

interface GetDocumentsResponse {
  documents: DocumentItem[];
  docCounts: number;
  indexedPages: number;
  categories: string[];
  currentPage: number;
  totalPages: number;
}

export async function GET(req: Request): Promise<Response> {
  try {
    await connectDB();
    const user = await protectRoute(req);

    const { searchParams } = new URL(req.url);

    const page = Math.max(1, Number(searchParams.get("page")) || 1);
    const limit = Math.max(1, Number(searchParams.get("limit")) || 6);
    const skip = (page - 1) * limit;

    const [documents, totalDocuments] = await Promise.all([
      Document.find({ user: user._id })
        .select("_id title pageCount createdAt pdfUrl category")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),

      Document.countDocuments({ user: user._id }),
    ]);

    const indexedPages = documents.reduce((total, doc) => total + (doc.pageCount ?? 0), 0);

    const categories = [...new Set(documents.map((doc) => doc.category).filter(Boolean))];

    const response: GetDocumentsResponse = {
      documents,
      docCounts: totalDocuments,
      indexedPages,
      categories,
      currentPage: page,
      totalPages: Math.ceil(totalDocuments / limit),
    };

    return Response.json(response, { status: 200 });
  } catch (error) {
    console.error("Error in fetching document route", error);
    if (error instanceof Error) {
      if (
        error.message === "Unauthorized" ||
        error.message === "Access token expired" ||
        error.message === "Invalid access token"
      ) {
        return Response.json(
          {
            message: error.message,
          },
          {
            status: 401,
          },
        );
      }
    }

    return Response.json(
      {
        message: "Failed to fetch document",
      },
      {
        status: 500,
      },
    );
  }
}
