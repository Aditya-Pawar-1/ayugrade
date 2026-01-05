"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import { Button } from "@/components/ui/button";
import { LuBriefcase, LuUser, LuArrowRight } from "react-icons/lu";

export default function SignUp() {
  const router = useRouter();

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Left Side - Branding */}
      <div className="relative hidden lg:block">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600" />
        <Image
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1170&auto=format&fit=crop"
          alt="Team collaboration"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="absolute inset-0 flex items-center justify-center p-12">
          <div className="text-center text-white">
            <h2 className="mb-4 text-5xl font-bold">Join AyurGrade</h2>
            <p className="text-xl">
              Whether you're seeking opportunities or hiring talent,
              <br />
              we have the perfect solution for you.
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Role Selection */}
      <div className="flex items-center justify-center bg-white p-6 sm:p-10 lg:p-16">
        <div className="w-full max-w-lg">
          {/* Logo */}
          <div className="mb-10">
            <Link href="/" className="inline-block">
              <span className="text-3xl font-bold text-gray-900">AyurGrade</span>
            </Link>
          </div>

          {/* Header */}
          <div className="mb-10">
            <h1 className="mb-3 text-4xl font-bold text-gray-900">Join as a candidate or recruiter</h1>
            <p className="text-lg text-gray-600">
              Choose the account type that best describes you
            </p>
          </div>

          {/* Role Cards */}
          <div className="space-y-4">
            {/* Candidate Card */}
            <button
              onClick={() => router.push("/signup/candidate")}
              className="group w-full rounded-xl border-2 border-gray-200 bg-white p-6 text-left transition-all hover:border-teal-600 hover:shadow-lg"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-teal-100 text-teal-600 transition-colors group-hover:bg-teal-600 group-hover:text-white">
                      <LuUser className="h-6 w-6" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">I'm a Candidate</h3>
                  </div>
                  <p className="text-gray-600">
                    Looking for internships, jobs, mentorships, and career growth opportunities
                  </p>
                  <ul className="mt-4 space-y-2">
                    <li className="flex items-center text-sm text-gray-600">
                      <span className="mr-2 text-teal-600">✓</span>
                      Browse thousands of opportunities
                    </li>
                    <li className="flex items-center text-sm text-gray-600">
                      <span className="mr-2 text-teal-600">✓</span>
                      Build your professional profile
                    </li>
                    <li className="flex items-center text-sm text-gray-600">
                      <span className="mr-2 text-teal-600">✓</span>
                      Get matched with top companies
                    </li>
                  </ul>
                </div>
                <LuArrowRight className="mt-2 h-6 w-6 text-gray-400 transition-colors group-hover:text-teal-600" />
              </div>
            </button>

            {/* Recruiter Card */}
            <button
              onClick={() => router.push("/signup/recruiter")}
              className="group w-full rounded-xl border-2 border-gray-200 bg-white p-6 text-left transition-all hover:border-purple-600 hover:shadow-lg"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100 text-purple-600 transition-colors group-hover:bg-purple-600 group-hover:text-white">
                      <LuBriefcase className="h-6 w-6" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">I'm a Recruiter</h3>
                  </div>
                  <p className="text-gray-600">
                    Looking to hire talented candidates and build amazing teams
                  </p>
                  <ul className="mt-4 space-y-2">
                    <li className="flex items-center text-sm text-gray-600">
                      <span className="mr-2 text-purple-600">✓</span>
                      Post job openings and internships
                    </li>
                    <li className="flex items-center text-sm text-gray-600">
                      <span className="mr-2 text-purple-600">✓</span>
                      Access a pool of talented candidates
                    </li>
                    <li className="flex items-center text-sm text-gray-600">
                      <span className="mr-2 text-purple-600">✓</span>
                      Streamline your hiring process
                    </li>
                  </ul>
                </div>
                <LuArrowRight className="mt-2 h-6 w-6 text-gray-400 transition-colors group-hover:text-purple-600" />
              </div>
            </button>
          </div>

          {/* Sign In Link */}
          <p className="mt-8 text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-blue-600 hover:text-blue-700">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
