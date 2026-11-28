import { NextRequest, NextResponse } from "next/server";
import { Types } from "mongoose";

import connectDB from "@/lib/db";
import { protectRoute } from "@/lib/auth";

import Document from "@/models/Document";
import DocumentChunk from "@/models/DocumentChunk";

import cloudinary from "@/lib/cloudinary";
import Chat from "@/models/chat";

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ documentId: string }> },
) {
  try {
    //  Authenticate user
    const user = await protectRoute(req);

    await connectDB();

    //  Validate document ID
    const { documentId } = await params;

    if (!Types.ObjectId.isValid(documentId)) {
      return NextResponse.json({ message: "Invalid document ID" }, { status: 400 });
    }

    //  Verify document ownership
    const document = await Document.findOne({
      _id: documentId,
      user: user._id,
    });

    if (!document) {
      return NextResponse.json({ message: "Document not found" }, { status: 404 });
    }

    //  Delete original PDF from Cloudinary
    if (document.cloudinaryPublicId) {
      const cloudinaryResult = await cloudinary.uploader.destroy(document.cloudinaryPublicId, {
        resource_type: "raw",
      });

      if (cloudinaryResult.result !== "ok" && cloudinaryResult.result !== "not found") {
        throw new Error("Failed to delete PDF from Cloudinary");
      }
    }

    //  Delete associated chunks and embeddings
    await DocumentChunk.deleteMany({
      document: document._id,
      user: user._id,
    });

    //  Delete associated conversations
    await Chat.deleteMany({
      document: document._id,
      user: user._id,
    });

    // Delete document record
    await Document.deleteOne({
      _id: document._id,
      user: user._id,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Document and associated data deleted successfully",
        deletedDocumentId: document._id,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Document deletion error:", error);

    if (error instanceof Error && error.message === "Access token expired") {
      return NextResponse.json({ message: "Access token expired" }, { status: 401 });
    }

    return NextResponse.json({ message: "Failed to delete document" }, { status: 500 });
  }
}
