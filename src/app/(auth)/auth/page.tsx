"use client";

import { userStore } from "@/store/userStore";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import ForgotPassword from "@/components/ForgotPassword";
import { LuEye } from "react-icons/lu";
import { motion } from "motion/react";

export default function AuthPage() {
  const [formType, setFormType] = useState<"login" | "signup">("login");
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const { loading, login, signup } = userStore();
  const router = useRouter();

  const handleSubmit = async () => {
    if (formType === "login") {
      if (!formData.email.trim() || !formData.password) {
        toast.error("All fields are required");
        return;
      }

      const result = await login({
        email: formData.email,
        password: formData.password,
      });

      if (result) {
        router.push("/");
      }
    } else {
      if (!formData.name || !formData.email || !formData.password) {
        toast.error("All fields are required");
        return;
      }

      const result = await signup(formData);

      if (result) {
        router.push("/");
      }
    }
  };

  return (
    <main className="flex min-h-screen w-screen items-center justify-center bg-black px-4">
      {showForgotPassword ? (
        <ForgotPassword onBackToLogin={() => setShowForgotPassword(false)} />
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-950 p-8"
        >
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-white">DocMind AI</h1>

            <p className="mt-2 text-zinc-400">
              {formType === "login" ? "Sign in" : "Create an account"} to
              continue
            </p>
          </div>

          <form
            onSubmit={(e: React.FormEvent<HTMLFormElement>) => {
              e.preventDefault();
              handleSubmit();
            }}
            className="space-y-4"
          >
            {formType === "signup" && (
              <div>
                <label className="mb-2 block text-sm text-zinc-400">
                  Username
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your username"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      name: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-zinc-800 bg-black px-4 py-3 text-white outline-none focus:border-blue-500"
                />
              </div>
            )}

            <div>
              <label className="mb-2 block text-sm text-zinc-400">Email</label>

              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter your email"
                required
                autoComplete="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    email: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-zinc-800 bg-black px-4 py-3 text-white outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-zinc-400">
                Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  required
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      password: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-zinc-800 bg-black px-4 py-3 pr-12 text-white outline-none focus:border-blue-500"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute top-1/2 right-4 -translate-y-1/2 text-zinc-400 hover:text-white"
                >
                  <LuEye size={20} />
                </button>
              </div>

              {formType === "signup" && (
                <p className="mt-2 text-xs text-zinc-500">
                  Password must be at least 6 characters and include an
                  uppercase letter, lowercase letter, number, and special
                  character.
                </p>
              )}

              {formType === "login" && (
                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => setShowForgotPassword(true)}
                    className="text-sm text-blue-500 hover:text-blue-400"
                  >
                    Forgot Password?
                  </button>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-blue-600 py-3 font-medium text-white transition hover:bg-blue-700"
            >
              {loading ? (
                <div>
                  Loading
                  <span className="ml-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
                </div>
              ) : formType === "login" ? (
                "Sign In"
              ) : (
                "Sign Up"
              )}
            </button>
          </form>

          <div className="my-6 flex items-center">
            <div className="h-px flex-1 bg-zinc-800"></div>
            <span className="px-3 text-sm text-zinc-500">OR</span>
            <div className="h-px flex-1 bg-zinc-800"></div>
          </div>

          <button
            type="button"
            onClick={() => {
              window.location.href = "/api/auth/google";
            }}
            className="flex w-full items-center justify-center gap-3 rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-3 text-sm font-medium text-white transition hover:border-zinc-600 hover:bg-zinc-900 active:scale-[0.98]"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill="#4285F4"
                d="M21.35 12.23c0-.79-.07-1.55-.2-2.28H12v4.31h5.24a4.48 4.48 0 0 1-1.94 2.94v2.45h3.14c1.84-1.69 2.91-4.18 2.91-7.42z"
              />
              <path
                fill="#34A853"
                d="M12 21.75c2.63 0 4.84-.87 6.45-2.35l-3.14-2.45c-.87.58-1.98.92-3.31.92-2.54 0-4.69-1.72-5.46-4.03H3.3v2.53A9.75 9.75 0 0 0 12 21.75z"
              />
              <path
                fill="#FBBC05"
                d="M6.54 13.84a5.86 5.86 0 0 1 0-3.68V7.63H3.3a9.75 9.75 0 0 0 0 8.74l3.24-2.53z"
              />
              <path
                fill="#EA4335"
                d="M12 6.13c1.43 0 2.71.49 3.72 1.46l2.79-2.79C16.84 3.26 14.63 2.25 12 2.25a9.75 9.75 0 0 0-8.7 5.38l3.24 2.53C7.31 7.85 9.46 6.13 12 6.13z"
              />
            </svg>

            <span>Continue with Google</span>
          </button>

          <p className="mt-6 text-center text-sm text-zinc-400">
            {formType === "login"
              ? "Don't have an account?"
              : "Already have an account?"}{" "}
            <button
              type="button"
              onClick={() =>
                setFormType(formType === "login" ? "signup" : "login")
              }
              className="text-blue-500 hover:text-blue-400"
            >
              {formType === "login" ? "Sign Up" : "Sign In"}
            </button>
          </p>
        </motion.div>
      )}
    </main>
  );
}
