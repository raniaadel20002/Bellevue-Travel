"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FiEye, FiEyeOff, FiLogIn } from "react-icons/fi";
import { toast } from "sonner";
import { useAuthStore } from "@/features/auth/useAuthStore";
import { loginAdmin } from "@/clientApi/authApi";
import AdminBrandingPanel from "./AdminBrandingPanel";
import ForgotPasswordFlow from "./ForgotPasswordFlow";

export default function AdminLoginPage() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isForgotMode, setIsForgotMode] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      toast.error("Please enter both email and password.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await loginAdmin({
        email: trimmedEmail,
        password,
      });

      if (response?.data?.accessToken || response?.data?.refreshToken) {
        setAuth({
          accessToken: response.data.accessToken,
          refreshToken: response.data.refreshToken,
          email: response.data.email || trimmedEmail,
          fullName: response.data.fullName || trimmedEmail.split("@")[0],
          role: response.data.role || "Admin",
        });
        toast.success("Signed in successfully");
        router.push("/admin/dashboard");
        return;
      }

      toast.error("Invalid response from server.");
    } catch (apiError: unknown) {
      const errObj = apiError as {
        response?: {
          status?: number;
          data?: { Message?: string; message?: string };
        };
      };
      const msg =
        errObj?.response?.data?.Message ||
        errObj?.response?.data?.message ||
        "Invalid email or password.";
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-[#F7F8FC] font-sans">
      {/* 1. Left Section: Visual Branding Panel */}
      <AdminBrandingPanel />

      {/* 2. Right Section: Login Card Area */}
      <section className="flex-1 flex items-center justify-center p-6 sm:p-10 lg:p-16 bg-[#F7F8FC]">
        <div className="w-full max-w-md bg-white rounded-[24px] sm:rounded-[32px] p-7 sm:p-10 shadow-[0px_10px_35px_rgba(16,28,73,0.06)] border border-[#DCE5F9]">
          {!isForgotMode ? (
            <>
              {/* Card Header */}
              <div className="mb-6 sm:mb-8">
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#1A3399] block mb-1.5">
                  Welcome Back
                </span>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#101C49]">
                  Sign in
                </h2>
                <p className="font-sans text-xs sm:text-sm text-[#5B6580] mt-1.5">
                  Use your administrator credentials to access the portal.
                </p>
              </div>

              {/* Login Form */}
              <form onSubmit={handleLogin} className="space-y-5">
                {/* Email Field */}
                <div className="space-y-1.5">
                  <label className="block text-xs sm:text-sm font-semibold text-[#101C49]">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-[#DCE5F9] bg-[#F7F8FC] text-sm text-[#101C49] font-medium placeholder:text-[#5B6580]/50 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#1A3399]/15 focus:border-[#1A3399] transition"
                  />
                </div>

                {/* Password Field */}
                <div className="space-y-1.5">
                  <label className="block text-xs sm:text-sm font-semibold text-[#101C49]">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full pl-4 pr-11 py-3 rounded-xl border border-[#DCE5F9] bg-[#F7F8FC] text-sm text-[#101C49] font-medium placeholder:text-[#5B6580]/50 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#1A3399]/15 focus:border-[#1A3399] transition"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#101C49] p-1.5 transition cursor-pointer"
                    >
                      {showPassword ? (
                        <FiEyeOff className="w-4 h-4" />
                      ) : (
                        <FiEye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Forgot Password Link */}
                <div className="flex justify-end pt-0.5">
                  <button
                    type="button"
                    onClick={() => setIsForgotMode(true)}
                    className="text-xs sm:text-sm font-semibold text-[#1A3399] hover:text-[#101C49] transition cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3.5 sm:py-4 rounded-full bg-[#1A3399] hover:bg-[#101C49] active:scale-[0.99] text-white font-sans font-bold text-sm sm:text-base tracking-wide shadow-md hover:shadow-lg transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FiLogIn className="w-4 h-4" />
                  <span>{isLoading ? "Signing in..." : "Sign In"}</span>
                </button>
              </form>
            </>
          ) : (
            <ForgotPasswordFlow
              initialEmail={email}
              onBackToLogin={() => setIsForgotMode(false)}
              onResetSuccess={() => {
                setIsForgotMode(false);
                setPassword("");
              }}
            />
          )}
        </div>
      </section>
    </div>
  );
}
