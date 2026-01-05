"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FaGoogle } from "react-icons/fa";
import { useAuth } from "@/hooks/useAuth";
import type { CandidateType } from "@/lib/api/types";

export default function CandidateSignUp() {
  const router = useRouter();
  const { signUp, error, clearError } = useAuth();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    firstName: "",
    lastName: "",
    candidateType: "college_student" as CandidateType,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [passwordError, setPasswordError] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear password error when user types
    if (name === "password" || name === "confirmPassword") {
      setPasswordError("");
    }
  };

  const validatePasswords = () => {
    if (formData.password !== formData.confirmPassword) {
      setPasswordError("Passwords do not match");
      return false;
    }
    if (formData.password.length < 8) {
      setPasswordError("Password must be at least 8 characters");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    setPasswordError("");

    if (!validatePasswords()) {
      return;
    }

    setIsLoading(true);

    try {
      await signUp({
        email: formData.email,
        password: formData.password,
        firstName: formData.firstName,
        lastName: formData.lastName,
        userType: "candidate",
        candidateType: formData.candidateType,
      });
      // Redirect to dashboard or home page on success
      router.push("/");
    } catch (err) {
      console.error("Sign up error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Left Side - Image */}
      <div className="relative hidden lg:block">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-600/90 to-teal-900/90" />
        <Image
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1171&auto=format&fit=crop"
          alt="Students collaborating"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 flex items-center justify-center p-12">
          <div className="text-center text-white">
            <h2 className="mb-4 text-4xl font-bold">Start Your Career Journey</h2>
            <p className="text-lg text-teal-100">
              Join thousands of candidates finding their dream opportunities
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Sign Up Form */}
      <div className="flex items-center justify-center bg-white p-6 sm:p-10 lg:p-16">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="mb-8">
            <Link href="/" className="inline-block">
              <span className="text-3xl font-bold text-gray-900">AyurGrade</span>
            </Link>
          </div>

          {/* Header */}
          <div className="mb-6">
            <h1 className="mb-2 text-3xl font-bold text-gray-900">Create Candidate Account</h1>
            <p className="text-gray-600">
              Find internships, jobs, and grow your career
            </p>
          </div>

          {/* Google Sign Up */}
          <div className="mb-6">
            <Button
              variant="outline"
              type="button"
              className="h-11 w-full justify-center gap-2 border-gray-300 bg-white font-medium text-gray-700 hover:bg-gray-50"
            >
              <FaGoogle className="h-4 w-4" />
              Continue with Google
            </Button>
          </div>

          {/* Divider */}
          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-white px-2 text-gray-500">or sign up with email</span>
            </div>
          </div>

          {/* Error Messages */}
          {error && (
            <div className="mb-4 rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-800">
              {error}
            </div>
          )}
          {passwordError && (
            <div className="mb-4 rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-800">
              {passwordError}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName" className="mb-2 block text-sm font-medium text-gray-900">
                  First Name
                </Label>
                <Input
                  id="firstName"
                  name="firstName"
                  type="text"
                  placeholder="John"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required
                  className="h-11 w-full"
                />
              </div>

              <div>
                <Label htmlFor="lastName" className="mb-2 block text-sm font-medium text-gray-900">
                  Last Name
                </Label>
                <Input
                  id="lastName"
                  name="lastName"
                  type="text"
                  placeholder="Doe"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  required
                  className="h-11 w-full"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-900">
                Email Address
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="john.doe@example.com"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="h-11 w-full"
              />
            </div>

            <div>
              <Label htmlFor="candidateType" className="mb-2 block text-sm font-medium text-gray-900">
                I am a
              </Label>
              <select
                id="candidateType"
                name="candidateType"
                value={formData.candidateType}
                onChange={handleInputChange}
                required
                className="h-11 w-full rounded-md border border-gray-300 bg-white px-3 text-gray-900 focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600"
              >
                <option value="school_student">School Student</option>
                <option value="college_student">College Student</option>
                <option value="fresher">Fresher (Recent Graduate)</option>
                <option value="professional">Working Professional</option>
              </select>
            </div>

            <div>
              <Label htmlFor="password" className="mb-2 block text-sm font-medium text-gray-900">
                Password
              </Label>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleInputChange}
                required
                minLength={8}
                className="h-11 w-full"
              />
            </div>

            <div>
              <Label htmlFor="confirmPassword" className="mb-2 block text-sm font-medium text-gray-900">
                Confirm Password
              </Label>
              <Input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                required
                minLength={8}
                className="h-11 w-full"
              />
              <p className="mt-1 text-xs text-gray-500">Must be at least 8 characters</p>
            </div>

            <div className="flex items-start">
              <input
                id="terms"
                type="checkbox"
                required
                className="mt-1 h-4 w-4 rounded border-gray-300 text-teal-600 focus:ring-teal-600"
              />
              <label htmlFor="terms" className="ml-2 text-sm text-gray-600">
                I agree to the{" "}
                <Link href="/terms" className="text-teal-600 hover:text-teal-700">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="text-teal-600 hover:text-teal-700">
                  Privacy Policy
                </Link>
              </label>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="h-11 w-full bg-teal-600 font-semibold text-white hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isLoading ? "Creating account..." : "Create Account"}
            </Button>
          </form>

          {/* Sign In Link */}
          <p className="mt-6 text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-teal-600 hover:text-teal-700">
              Sign in
            </Link>
          </p>

          {/* Recruiter Link */}
          <p className="mt-4 text-center text-sm text-gray-600">
            Are you a recruiter?{" "}
            <Link href="/signup/recruiter" className="font-semibold text-purple-600 hover:text-purple-700">
              Sign up as recruiter
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
