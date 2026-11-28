import { NextRequest, NextResponse } from "next/server";
import { randomInt } from "crypto";
import connectDB from "@/lib/db";
import User from "@/models/User";
import sendEmail from "@/lib/emails/nodemailer";
import forgotPasswordEmail from "@/lib/emails/forgotPasswordEmail";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ message: "Email is required" }, { status: 400 });
    }

    const user = await User.findOne({
      email: email.toLowerCase(),
    });

    if (!user) {
      return NextResponse.json({
        success: true,
        message: "If your account exists, a verification code has been sent.",
      });
    }

    // Generate 6-digit OTP
    const otp = randomInt(100000, 1000000).toString();

    // Save OTP with 10-minute expiry
    user.resetPasswordOtp = otp;
    user.resetPasswordOtpExpiry = new Date(Date.now() + 10 * 60 * 1000);

    await user.save();

    // Send OTP email
    const result = await sendEmail(
      user.email,
      "Your DocMind AI Password Reset Code",
      forgotPasswordEmail({
        name: user.name,
        otp,
      }),
    );

    if (!result.success) {
      user.resetPasswordOtp = null;
      user.resetPasswordOtpExpiry = null;

      await user.save();

      return NextResponse.json(
        { message: "Unable to send verification email. Please try again." },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Verification code sent to your email.",
    });
  } catch (error) {
    console.error("Forgot password error:", error);

    return NextResponse.json({ message: "Something went wrong" }, { status: 500 });
  }
}
