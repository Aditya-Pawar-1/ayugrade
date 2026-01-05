"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LuArrowLeft, LuMail } from "react-icons/lu";

export default function ForgotPassword() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    // TODO: Implement forgot password API call when backend is ready
    // For now, just show a success message
    setTimeout(() => {
      setIsSubmitted(true);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Left Side - Image */}
      <div className="relative hidden lg:block">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/90 to-blue-900/90" />
        <Image
          src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1170&auto=format&fit=crop"
          alt="Reset password"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Right Side - Form */}
      <div className="flex items-center justify-center bg-white p-6 sm:p-10 lg:p-16">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="mb-10">
            <Link href="/" className="inline-block">
              <span className="text-3xl font-bold text-gray-900">
                AyurGrade
              </span>
            </Link>
          </div>

          {!isSubmitted ? (
            <>
              {/* Header */}
              <div className="mb-8">
                <h1 className="mb-2 text-4xl font-bold text-gray-900">
                  Forgot Password?
                </h1>
                <p className="text-gray-600">
                  No worries, we'll send you reset instructions.
                </p>
              </div>

              {/* Error Message */}
              {error && (
                <div className="mb-4 rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-800">
                  {error}
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <Label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-900">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-11 w-full border-gray-300 bg-white text-gray-900 placeholder:text-gray-500 focus-visible:border-blue-600 focus-visible:ring-1 focus-visible:ring-blue-600"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="h-11 w-full bg-blue-600 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isLoading ? "Sending..." : "Reset Password"}
                </Button>
              </form>
            </>
          ) : (
            // Success State
            <div className="text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                <LuMail className="h-8 w-8 text-green-600" />
              </div>
              <h1 className="mb-2 text-3xl font-bold text-gray-900">
                Check your email
              </h1>
              <p className="mb-6 text-gray-600">
                We sent a password reset link to
                <br />
                <span className="font-medium text-gray-900">{email}</span>
              </p>
              <p className="text-sm text-gray-500">
                Didn't receive the email?{" "}
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="font-medium text-blue-600 hover:text-blue-700"
                >
                  Click to resend
                </button>
              </p>
            </div>
          )}

          {/* Back to Login */}
          <div className="mt-8">
            <Link
              href="/login"
              className="flex items-center justify-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              <LuArrowLeft className="h-4 w-4" />
              Back to log in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
