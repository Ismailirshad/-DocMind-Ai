import { protectRoute } from "@/lib/auth";
import connectDB from "@/lib/db";
import { protectRateLimit } from "@/lib/protectRateLimit";
import { historyLimiter } from "@/lib/ratelimit";
import Chat from "@/models/chat";
import Document from "@/models/Document";
import { Types } from "mongoose";

interface IchatStats {
  _id: Types.ObjectId;
  chatCount: number;
  lastChat?: Date;
}

interface Idocuments {
  _id: Types.ObjectId;
  title: string;
}

interface IHistory {
  _id: Idocuments;
  chatCount: number;
  lastChat?: Date;
}

export async function GET(req: Request): Promise<Response> {
  try {
    //Checking the rate limit for the login endpoint
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

    const blocked = await protectRateLimit(historyLimiter, ip);

    if (blocked) return blocked;
    await connectDB();
    const user = await protectRoute(req);

    const { searchParams } = new URL(req.url);

    const page = Math.max(1, Number(searchParams.get("page")) || 1);
    const limit = Math.max(1, Number(searchParams.get("limit")) || 6);
    const skip = (page - 1) * limit;

    const [documents, chatStats, chatCounts, documentCounts] = await Promise.all([
      Document.find({ user: user._id }).select("_id title").skip(skip).limit(limit).lean(),

      Chat.aggregate<IchatStats>([
        { $match: { user: user._id } },
        {
          $group: {
            _id: "$document",
            chatCount: { $sum: 1 },
            lastChat: { $max: "$createdAt" },
          },
        },
      ]),

      Chat.countDocuments({ user: user._id }),

      Document.countDocuments({ user: user._id }),
    ]);

    const statsByDocument = new Map<string, IchatStats>(
      chatStats.map((stat) => [String(stat._id), stat]),
    );

    const history: IHistory[] = documents.map((document) => {
      const stats = statsByDocument.get(String(document._id));

      return {
        _id: document,
        chatCount: stats?.chatCount ?? 0,
        lastChat: stats?.lastChat,
      };
    });

    return Response.json(
      {
        history,
        chatCounts,
        documentCounts,
        historyCurrentPage: page,
        historyTotalPages: Math.ceil(documentCounts / limit),
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error in history fetching route:", error);
    if (error instanceof Error && error.message === "Access token expired") {
      return Response.json(
        {
          message: "Access token expired",
        },
        {
          status: 401,
        },
      );
    }

    return Response.json(
      {
        message: "Failed to fetch history",
      },
      {
        status: 500,
      },
    );
  }
}
