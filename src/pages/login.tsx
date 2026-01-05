"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FaGoogle, FaLinkedin } from "react-icons/fa";
import { useAuth } from "@/hooks/useAuth";

export default function Login() {
  const router = useRouter();
  const { signIn, error, clearError, user } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    setIsLoading(true);

    try {
      await signIn({ email, password });
      // Redirect based on user type
      // Note: user state will be updated after signIn completes
      // We'll redirect in a useEffect that watches for user changes
      setIsLoading(false);
    } catch (err) {
      // Error is handled by the context
      console.error("Login error:", err);
      setIsLoading(false);
    }
  };

  // Redirect after successful login based on user type
  useEffect(() => {
    if (user) {
      if (user.userType === "recruiter") {
        router.push("/dashboard/recruiter");
      } else {
        router.push("/");
      }
    }
  }, [user, router]);

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Left Side - Image */}
      <div className="relative hidden lg:block">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/90 to-blue-900/90" />
        <Image
          src="https://plus.unsplash.com/premium_photo-1661277604122-4324e519402a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Students collaborating"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Right Side - Login Form */}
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

          {/* Header */}
          <div className="mb-8">
            <h1 className="mb-2 text-4xl font-bold text-gray-900">
              Sign in
            </h1>
            <p className="text-gray-600">
              Welcome back! Please enter your details.
            </p>
          </div>

          {/* Social Login */}
          <div className="mb-6 grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              type="button"
              className="h-11 justify-center gap-2 border-gray-300 bg-white font-medium text-gray-700 hover:bg-gray-50"
            >
              <FaGoogle className="h-4 w-4" />
              Google
            </Button>
            <Button
              variant="outline"
              type="button"
              className="h-11 justify-center gap-2 border-gray-300 bg-white font-medium text-gray-700 hover:bg-gray-50"
            >
              <FaLinkedin className="h-4 w-4" />
              LinkedIn
            </Button>
          </div>

          {/* Divider */}
          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-white px-2 text-gray-500">or</span>
            </div>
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

            <div>
              <div className="mb-2 flex items-center justify-between">
                <Label htmlFor="password" className="text-sm font-medium text-gray-900">
                  Password
                </Label>
                <Link
                  href="/forgot-password"
                  className="text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                  Forgot password
                </Link>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-11 w-full border-gray-300 bg-white text-gray-900 placeholder:text-gray-500 focus-visible:border-blue-600 focus-visible:ring-1 focus-visible:ring-blue-600"
              />
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="h-11 w-full bg-blue-600 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isLoading ? "Signing in..." : "Sign in"}
            </Button>
          </form>

          {/* Sign Up Link */}
          <p className="mt-8 text-center text-sm text-gray-600">
            Don't have an account?{" "}
            <Link
              href="/signup"
              className="font-semibold text-blue-600 hover:text-blue-700"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
