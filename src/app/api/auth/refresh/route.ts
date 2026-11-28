import User from "@/models/User";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import connectDB from "@/lib/db";
import { JwtPayload } from "@/lib/auth";
import { refreshLimiter } from "@/lib/ratelimit";
import { protectRateLimit } from "@/lib/protectRateLimit";

export async function GET(req: Request) {
  try {
    //Checking the rate limit for the login endpoint
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

    const blocked = await protectRateLimit(refreshLimiter, ip);

    if (blocked) return blocked;

    await connectDB();
    const cookieStore = await cookies();
    const existingRefreshToken = cookieStore.get("refreshToken")?.value;
    if (!existingRefreshToken) {
      return NextResponse.json({ message: "Refresh token not found" }, { status: 401 });
    }

    const decoded = jwt.verify(existingRefreshToken, process.env.REFRESH_SECRET!) as JwtPayload;

    const existUser = await User.findById(decoded.id);

    if (!existUser) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    const accessToken = jwt.sign({ id: existUser._id }, process.env.ACCESS_SECRET!, {
      expiresIn: "15m",
    });

    return NextResponse.json({ accessToken }, { status: 201 });
  } catch (error) {
    console.log("Error refreshing access token:", error);
    return NextResponse.json({ message: "Refresh token not found, Please login" }, { status: 401 });
  }
}
