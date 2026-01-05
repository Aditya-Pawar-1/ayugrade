import { useEffect, useRef } from "react";
import { Geist } from "next/font/google";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { Navbar } from "@/components/navbar";

gsap.registerPlugin(ScrollTrigger);

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export default function Home() {
  const faqRef = useRef(null);
  const aboutRef = useRef(null);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Use GSAP context for better cleanup
    const ctx = gsap.context(() => {
      // Set default GSAP settings for smoother animations
      gsap.defaults({
        ease: "power2.out",
        duration: 0.6,
      });

      // Hero Section - Simple fade in
      gsap.from(".hero-title", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.2,
        clearProps: "all", // Clear inline styles after animation
      });

      gsap.from(".hero-subtitle", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        delay: 0.4,
        clearProps: "all",
      });

      gsap.from(".hero-badge", {
        opacity: 0,
        duration: 0.5,
        delay: 0.6,
        clearProps: "all",
      });

      gsap.from(".hero-card", {
        y: 20,
        opacity: 0,
        stagger: 0.05,
        delay: 0.7,
        clearProps: "all",
      });

      // Simple scroll animations for sections
      const createScrollAnimation = (selector: string, trigger: Element | null) => {
        if (!trigger) return;

        gsap.from(selector, {
          y: 30,
          opacity: 0,
          duration: 0.5,
          stagger: 0.1,
          clearProps: "all",
          scrollTrigger: {
            trigger,
            start: "top 85%",
            once: true,
            markers: false,
          },
        });
      };

      // Apply animations to About section
      createScrollAnimation(".about-content", aboutRef.current);
      createScrollAnimation(".about-metric", aboutRef.current);

      // Apply animations to FAQ section
      createScrollAnimation(".faq-item", faqRef.current);
    }, mainRef);

    // Cleanup - this will kill all animations and ScrollTriggers created in the context
    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div className={`${geistSans.variable} min-h-screen bg-background font-sans`}>
      <Navbar />

      <main ref={mainRef} className="container mx-auto max-w-7xl px-4 py-12">
        {/* Hero Section */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left Column - Main Content */}
          <div className="flex flex-col justify-center space-y-8">
            <div>
              <h1 className="hero-title mb-4 text-5xl font-bold tracking-tight lg:text-6xl">
                <span className="text-[#5B4CCC]">Unlock</span> Your Career
              </h1>
              <p className="hero-subtitle text-lg text-muted-foreground">
                Explore opportunities from across the globe to grow, showcase skills, gain CV points & get hired by your dream company.
              </p>
            </div>

            {/* User Testimonial */}
            <div className="hero-badge flex w-max items-center gap-3 rounded-4xl bg-linear-to-r from-purple-100 to-purple-50 px-5 py-4">
              <p className="text-base font-semibold">Just Went Ayur Grade Pro!</p>
            </div>
          </div>

          {/* Right Column - Category Cards */}
          <div className="grid grid-cols-2 gap-3">
            {/* Internships */}
            <div className="hero-card group cursor-pointer overflow-hidden rounded-2xl bg-linear-to-br from-teal-300 to-teal-200 p-3  transition-transform hover:scale-105">
              <div className="mb-4">
                <h3 className="mb-0.5 text-lg font-bold text-gray-800">Internships</h3>
                <p className="text-xs leading-tight text-gray-700">Gain</p>
                <p className="text-xs leading-tight text-gray-700">Practical</p>
                <p className="text-xs leading-tight text-gray-700">Experience</p>
              </div>
              <div className="flex justify-end">
                <div className="text-3xl">📱</div>
              </div>
            </div>

            {/* Mentorships */}
            <div className="hero-card group cursor-pointer overflow-hidden rounded-2xl bg-linear-to-br from-orange-300 to-orange-200 p-3  transition-transform hover:scale-105">
              <div className="mb-4">
                <h3 className="mb-0.5 text-lg font-bold text-gray-800">Mentorships</h3>
                <p className="text-xs leading-tight text-gray-700">Guidance</p>
                <p className="text-xs leading-tight text-gray-700">From Top Mentors</p>
              </div>
              <div className="flex justify-end">
                <div className="text-3xl">👨‍💼</div>
              </div>
            </div>

            {/* Jobs */}
            <div className="hero-card group cursor-pointer overflow-hidden rounded-2xl bg-linear-to-br from-blue-300 to-blue-200 p-3 transition-transform hover:scale-105">
              <div className="mb-4">
                <h3 className="mb-0.5 text-lg font-bold text-gray-800">Jobs</h3>
                <p className="text-xs leading-tight text-gray-700">Explore</p>
                <p className="text-xs leading-tight text-gray-700">Diverse Careers</p>
              </div>
              <div className="flex justify-end">
                <div className="text-3xl">💼</div>
              </div>
            </div>

            {/* Practice */}
            <div className="hero-card group cursor-pointer overflow-hidden rounded-2xl bg-linear-to-br from-purple-300 to-purple-200 p-3 transition-transform hover:scale-105">
              <div className="mb-4">
                <h3 className="mb-0.5 text-lg font-bold text-gray-800">Practice</h3>
                <p className="text-xs leading-tight text-gray-700">Refine</p>
                <p className="text-xs leading-tight text-gray-700">Skills Daily</p>
              </div>
              <div className="flex justify-end">
                <div className="text-3xl">💻</div>
              </div>
            </div>

            {/* Competitions */}
            <div className="hero-card group cursor-pointer overflow-hidden rounded-2xl bg-linear-to-br from-yellow-300 to-yellow-200 p-3 transition-transform hover:scale-105">
              <div className="mb-4">
                <h3 className="mb-0.5 text-lg font-bold text-gray-800">Competitions</h3>
                <p className="text-xs leading-tight text-gray-700">Battle</p>
                <p className="text-xs leading-tight text-gray-700">For Excellence</p>
              </div>
              <div className="flex justify-end">
                <div className="text-3xl">🏆</div>
              </div>
            </div>

            {/* More */}
            <div className="hero-card group cursor-pointer overflow-hidden rounded-2xl bg-linear-to-br from-pink-300 to-pink-200 p-3 transition-transform hover:scale-105">
              <div className="mb-4 flex items-center gap-1.5">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" />
                </svg>
                <h3 className="text-lg font-bold text-gray-800">More</h3>
              </div>
              <div className="flex justify-end">
                <div className="text-3xl">🎯</div>
              </div>
            </div>
          </div>
        </div>

        {/* Who's using Ayur Grade Section */}
        <section className="mt-20">
          <h2 className="mb-8 text-2xl font-semibold">Who&apos;s using Ayur Grade?</h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* Students and Professionals */}
            <div className="group cursor-pointer overflow-hidden rounded-xl border-[0.5px] border-gray-300 bg-card p-4 transition-all hover:shadow-lg">
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <h3 className="mb-1 text-lg leading-tight">Students and Professionals</h3>
                  <p className="text-xs leading-snug text-muted-foreground">
                    <span className="text-foreground">Unlock Your Potential:</span> Compete, Build Resume, Grow and get Hired!
                  </p>
                </div>
                <div className="h-20 w-30 shrink-0 overflow-hidden rounded-xl bg-blue-200">
                  <div className="flex h-full w-full items-center justify-center text-4xl">

                  </div>
                </div>
              </div>
            </div>

            {/* Companies and Recruiters */}
            <div className="group cursor-pointer overflow-hidden rounded-xl border-[0.5px] border-gray-300 bg-card p-4 transition-all hover:shadow-lg">
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <h3 className="mb-1 text-lg leading-tight">Companies and Recruiters</h3>
                  <p className="text-xs leading-snug text-muted-foreground">
                    <span className="text-foreground">Discover Right Talent:</span> Hire, Engage, and Brand Like Never Before!
                  </p>
                </div>
                <div className="h-20 w-30 shrink-0 overflow-hidden rounded-xl bg-purple-200">
                  <div className="flex h-full w-full items-center justify-center text-4xl">

                  </div>
                </div>
              </div>
            </div>

            {/* Colleges */}
            <div className="group cursor-pointer overflow-hidden rounded-xl border-[0.5px] border-gray-300 bg-card p-4 transition-all hover:shadow-lg">
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <h3 className="mb-1 text-lg leading-tight">Colleges</h3>
                  <p className="text-xs leading-snug text-muted-foreground">
                    <span className="text-foreground">Bridge Academia and Industry:</span> Empower Students with Real-World Opportunities!
                  </p>
                </div>
                <div className="h-20 w-30 shrink-0 overflow-hidden rounded-xl bg-yellow-200">
                  <div className="flex h-full w-full items-center justify-center text-4xl">

                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Our Platform Section */}
        <section ref={aboutRef} className="relative mt-32 overflow-hidden rounded-[50px] bg-linear-to-r from-green-100 to-green-50/25 px-8 py-16 lg:px-16 lg:py-20">
          {/* Subtle green gradient glow on the right */}
          <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-linear-to-l from-green-100/40 to-transparent" />

          <div className="relative grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left Column - Content */}
            <div className="about-content flex flex-col justify-center space-y-6">
              {/* Label */}
              <p className="text-sm text-green-600">
                About Our Platform
              </p>

              {/* Headline */}
              <h2 className="text-2xl font-bold leading-tight lg:text-[33px]">
                Transform Healthcare Recruitment With  Smarter, Faster, Data-Driven Technology
              </h2>

              {/* Supporting paragraph */}
              <p className="text-base leading-relaxed text-muted-foreground">
                Our platform streamlines hospital hiring from credential verification to onboarding.
                Match qualified medical professionals with the right positions faster, reduce time-to-hire,
                and build exceptional healthcare teams with AI-powered candidate screening and compliance tracking.
              </p>

              {/* CTA Button */}
              <div>
                <button type="button" className="rounded-full bg-green-600 px-8 py-3 text-sm font-semibold text-white transition-all hover:bg-green-700 hover:shadow-lg">
                  About Us
                </button>
              </div>
            </div>

            {/* Right Column - Metrics */}
            <div className="flex flex-col justify-center space-y-6">
              {/* Metric 1: 120k Users */}
              <div className="about-metric group relative rounded-2xl border-2 border-green-200/60 bg-white p-8 transition-all">
                {/* Corner brackets */}
                <div className="absolute left-0 top-0 h-8 w-8 border-l-2 border-t-2 border-green-500" />
                <div className="absolute right-0 top-0 h-8 w-8 border-r-2 border-t-2 border-green-500" />
                <div className="absolute bottom-0 left-0 h-8 w-8 border-b-2 border-l-2 border-green-500" />
                <div className="absolute bottom-0 right-0 h-8 w-8 border-b-2 border-r-2 border-green-500" />

                <div className="relative">
                  <h3 className="mb-3 text-5xl font-bold text-green-600">120k</h3>
                  <p className="text-lg font-semibold text-foreground">Healthcare Professionals</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Trusted by hospital HR teams to connect with qualified doctors, nurses, and medical staff
                    through verified credentials and intelligent matching.
                  </p>
                </div>
              </div>

              {/* Metric 2: 120+ Companies */}
              <div className="about-metric group relative rounded-2xl border-2 border-green-200/60 bg-white p-8 transition-all">
                {/* Corner brackets */}
                <div className="absolute left-0 top-0 h-8 w-8 border-l-2 border-t-2 border-green-500" />
                <div className="absolute right-0 top-0 h-8 w-8 border-r-2 border-t-2 border-green-500" />
                <div className="absolute bottom-0 left-0 h-8 w-8 border-b-2 border-l-2 border-green-500" />
                <div className="absolute bottom-0 right-0 h-8 w-8 border-b-2 border-r-2 border-green-500" />

                <div className="relative">
                  <h3 className="mb-3 text-5xl font-bold text-green-600">120+</h3>
                  <p className="text-lg font-semibold text-foreground">Hospitals & Clinics</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Leading healthcare facilities using our platform to streamline recruitment,
                    ensure compliance, and build exceptional medical teams with data-driven hiring decisions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section ref={faqRef} className="mt-32">
          <h2 className="section-title mb-4 text-center text-3xl font-bold">Frequently Asked Questions</h2>
          <p className="mb-16 text-center text-muted-foreground">Everything you need to know about Ayur Grade</p>

          <div className="mx-auto max-w-3xl space-y-4">
            {/* FAQ 1 */}
            <details className="faq-item group rounded-xl border border-gray-200 bg-card p-6 transition-all hover:shadow-lg">
              <summary className="flex cursor-pointer items-center justify-between font-semibold">
                <span>What is Ayur Grade?</span>
                <span className="text-2xl transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 text-sm text-muted-foreground">
                Ayur Grade is India's leading career platform connecting students and professionals with internships, jobs, mentorships, and competitions. We help you build your career through AI-powered matching, skill assessments, and comprehensive career tools.
              </p>
            </details>

            {/* FAQ 2 */}
            <details className="group rounded-xl border border-gray-200 bg-card p-6 transition-all hover:shadow-lg">
              <summary className="flex cursor-pointer items-center justify-between font-semibold">
                <span>Is Ayur Grade free to use?</span>
                <span className="text-2xl transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 text-sm text-muted-foreground">
                Yes! Ayur Grade offers a free plan with access to thousands of opportunities, basic resume builder, and skill assessments. Our Pro plan (₹499/month) unlocks advanced features like AI matching, unlimited assessments, and verified certificates.
              </p>
            </details>

            {/* FAQ 3 */}
            <details className="group rounded-xl border border-gray-200 bg-card p-6 transition-all hover:shadow-lg">
              <summary className="flex cursor-pointer items-center justify-between font-semibold">
                <span>How does the AI job matching work?</span>
                <span className="text-2xl transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 text-sm text-muted-foreground">
                Our AI analyzes your profile, skills, interests, and career goals to recommend the most relevant opportunities. It learns from your interactions and continuously improves recommendations to match you with positions where you're most likely to succeed.
              </p>
            </details>

            {/* FAQ 4 */}
            <details className="group rounded-xl border border-gray-200 bg-card p-6 transition-all hover:shadow-lg">
              <summary className="flex cursor-pointer items-center justify-between font-semibold">
                <span>Are the certificates recognized by employers?</span>
                <span className="text-2xl transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 text-sm text-muted-foreground">
                Yes! All certificates from Ayur Grade are blockchain-verified and widely recognized by top companies across India. They validate your skills and achievements, adding credibility to your profile and resume.
              </p>
            </details>

            {/* FAQ 5 */}
            <details className="group rounded-xl border border-gray-200 bg-card p-6 transition-all hover:shadow-lg">
              <summary className="flex cursor-pointer items-center justify-between font-semibold">
                <span>Can I cancel my Pro subscription anytime?</span>
                <span className="text-2xl transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 text-sm text-muted-foreground">
                Absolutely! You can cancel your Pro subscription at any time. You'll continue to have access to Pro features until the end of your billing period, after which you'll automatically switch to the free plan.
              </p>
            </details>

            {/* FAQ 6 */}
            <details className="group rounded-xl border border-gray-200 bg-card p-6 transition-all hover:shadow-lg">
              <summary className="flex cursor-pointer items-center justify-between font-semibold">
                <span>How do I get started?</span>
                <span className="text-2xl transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 text-sm text-muted-foreground">
                Simply sign up with your email, complete your profile with your skills and education, and start browsing opportunities. Our AI will immediately begin recommending matches based on your profile. You can apply to opportunities with just one click!
              </p>
            </details>
          </div>
        </section>
      </main>
    </div>
  );
}
