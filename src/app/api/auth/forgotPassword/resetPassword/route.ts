import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import connectDB from "@/lib/db";
import User from "@/models/User";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const { email, otp, newPassword } = await req.json();

    if (!email || !otp || !newPassword) {
      return NextResponse.json(
        { message: "Email, OTP and new password are required" },
        { status: 400 },
      );
    }

    if (newPassword.length < 6) {
      return NextResponse.json(
        { message: "Password must contain at least 6 characters" },
        { status: 400 },
      );
    }

    // Verify OTP and expiry again
    const user = await User.findOne({
      email: email.toLowerCase(),
      resetPasswordOtp: otp,
      resetPasswordOtpExpiry: { $gt: new Date() },
    });

    if (!user) {
      return NextResponse.json(
        { message: "Invalid or expired verification code" },
        { status: 400 },
      );
    }

    // Update password
    user.password = await bcrypt.hash(newPassword, 10);

    // Clear OTP fields
    user.resetPasswordOtp = null;
    user.resetPasswordOtpExpiry = null;

    await user.save();

    return NextResponse.json({
      success: true,
      message: "Password reset successfully. Please sign in.",
    });
  } catch (error) {
    console.error("Reset password error:", error);

    return NextResponse.json({ message: "Something went wrong" }, { status: 500 });
  }
}
