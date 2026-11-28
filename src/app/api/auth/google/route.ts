import { NextResponse } from "next/server";
import { google } from "googleapis";
import { randomBytes } from "crypto";

const oauth2Client = new google.auth.OAuth2(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  process.env.GOOGLE_REDIRECT_URI,
);

export async function GET() {
  try {
    const state = randomBytes(32).toString("hex");

    const url = oauth2Client.generateAuthUrl({
      access_type: "offline",
      scope: ["openid", "email", "profile"],
      prompt: "select_account",
      state,
    });

    const response = NextResponse.redirect(url);

    // 4. Store state in a secure HTTP-only cookie
    response.cookies.set("google_oauth_state", state, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 10, // 10 minutes
      path: "/api/auth/google/callback",
    });
    return response;
  } catch (error) {
    console.error("Google OAuth initiation error:", error);

    return NextResponse.json({ message: "Unable to initiate Google login" }, { status: 500 });
  }
}
