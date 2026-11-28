"use client";

import { userStore } from "@/store/userStore";
import { useState } from "react";
import { LuEye } from "react-icons/lu";

export default function ForgotPassword({ onBackToLogin }: { onBackToLogin: () => void }) {
  const { sendForgotPasswordOtp, verifyForgotPasswordOtp, resetForgotPassword } = userStore();

  const [step, setStep] = useState("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // STEP  Send OTP
  const sendOtp = async () => {
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const result = await sendForgotPasswordOtp(email);

      if (!result.success) {
        setError(result.message);
        return;
      }

      setStep("otp");
      setMessage(result.message);
    } finally {
      setLoading(false);
    }
  };

  // STEP  Verify OTP
  const verifyOtp = async () => {
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const result = await verifyForgotPasswordOtp(email, otp);

      if (!result.success) {
        setError(result.message);
        return;
      }

      setStep("password");
      setMessage("Verification successful.");
    } finally {
      setLoading(false);
    }
  };

  // STEP  Reset password
  const resetPassword = async () => {
    setError("");
    setMessage("");

    if (newPassword.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const result = await resetForgotPassword(email, otp, newPassword);

      if (!result.success) {
        setError(result.message);
        return;
      }

      setMessage("Password reset successfully! Redirecting to sign in...");

      setTimeout(() => {
        onBackToLogin();
      }, 1500);
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-zinc-800 bg-black px-4 py-3 text-white placeholder:text-zinc-500 outline-none focus:border-blue-500";

  const buttonClass =
    "w-full rounded-lg bg-blue-600 py-3 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-950 p-7">
      <div className="flex items-center justify-center">
        <img src="/logo.png" alt="DocMind AI" className="h-auto w-34 object-contain" />
      </div>

      {/* EMAIL STEP */}
      {step === "email" && (
        <>
          <h2 className="text-center text-xl font-semibold text-white">Forgot Password?</h2>

          <p className="mt-2 mb-3 text-center text-sm text-zinc-400">
            Enter your registered email address
          </p>

          <label className="mb-2 block text-sm text-zinc-400">Email</label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className={inputClass}
          />
          <span className="pl-2 text-xs text-zinc-400">We'll send you a verification code</span>

          <button
            type="button"
            onClick={sendOtp}
            disabled={loading || !email.trim()}
            className={`${buttonClass} mt-5`}
          >
            {loading ? "Sending..." : "Send Verification Code"}
          </button>
        </>
      )}

      {/* OTP STEP */}
      {step === "otp" && (
        <>
          <h2 className="mt-4 text-center text-xl font-semibold text-white">Verify Your Email</h2>

          <p className="mt-2 mb-6 text-center text-sm text-zinc-400">
            Enter the 6-digit code sent to <span className="text-white">{email}</span>
          </p>

          <label className="mb-2 block text-sm text-zinc-400">Verification Code</label>

          <input
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
            placeholder="Enter 6-digit code"
            className={`${inputClass} text-center text-xl tracking-[10px]`}
          />

          <button
            type="button"
            onClick={verifyOtp}
            disabled={loading || otp.length !== 6}
            className={`${buttonClass} mt-5`}
          >
            {loading ? "Verifying..." : "Verify Code"}
          </button>

          <button
            type="button"
            onClick={sendOtp}
            disabled={loading}
            className="mt-4 w-full text-sm text-blue-500 hover:text-blue-400 disabled:opacity-50"
          >
            Resend Code
          </button>

          <button
            type="button"
            onClick={() => {
              setStep("email");
              setOtp("");
              setError("");
              setMessage("");
            }}
            className="mt-4 w-full text-sm text-zinc-400 hover:text-white"
          >
            Change Email
          </button>
        </>
      )}

      {/* NEW PASSWORD STEP */}
      {step === "password" && (
        <>
          <h2 className="mt-4 text-center text-xl font-semibold text-white">Create New Password</h2>

          <p className="mt-2 mb-6 text-center text-sm text-zinc-400">
            Choose a new password for your account.
          </p>

          <label className="mb-2 block text-sm text-zinc-400">New Password</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter new password"
              className={`${inputClass} mb-4`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute top-1/2 right-4 -translate-y-1/2 text-zinc-400 hover:text-white"
            >
              <LuEye size={20} />
            </button>
          </div>

          <label className="mb-2 block text-sm text-zinc-400">Confirm Password</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm new password"
              className={inputClass}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute top-1/2 right-4 -translate-y-1/2 text-zinc-400 hover:text-white"
            >
              <LuEye size={20} />
            </button>
          </div>

          <button
            type="button"
            onClick={resetPassword}
            disabled={loading || !newPassword || !confirmPassword}
            className={`${buttonClass} mt-5`}
          >
            {loading ? "Resetting..." : "Reset Password"}
          </button>
        </>
      )}

      {/* FEEDBACK */}
      {error && <p className="mt-4 text-center text-sm text-red-400">{error}</p>}

      {message && <p className="mt-4 text-center text-sm text-green-400">{message}</p>}

      {/* BACK TO LOGIN */}
      <button
        type="button"
        onClick={onBackToLogin}
        className="mt-6 w-full text-sm text-zinc-400 transition hover:text-white"
      >
        ← Back to Sign In
      </button>
    </div>
  );
}
