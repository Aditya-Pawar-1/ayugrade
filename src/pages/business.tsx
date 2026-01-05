import { useEffect, useRef } from "react";
import { Geist } from "next/font/google";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { LuBriefcaseBusiness, LuUsers, LuCalendar, LuChartBar, LuShield } from "react-icons/lu";

gsap.registerPlugin(ScrollTrigger);

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export default function Business() {
  const mainRef = useRef<HTMLElement>(null);
  const featuresRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.defaults({
        ease: "power2.out",
        duration: 0.6,
      });

      // Hero animations
      gsap.from(".business-hero-title", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.2,
        clearProps: "all",
      });

      gsap.from(".business-hero-subtitle", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        delay: 0.4,
        clearProps: "all",
      });

      gsap.from(".business-hero-cta", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        delay: 0.6,
        clearProps: "all",
      });

      // Features animation
      if (featuresRef.current) {
        gsap.from(".feature-card", {
          y: 30,
          opacity: 0,
          duration: 0.5,
          stagger: 0.1,
          clearProps: "all",
          scrollTrigger: {
            trigger: featuresRef.current,
            start: "top 85%",
            once: true,
          },
        });
      }
    }, mainRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div className={`${geistSans.variable} min-h-screen bg-background font-sans`}>
      <Navbar />

      <main ref={mainRef} className="container mx-auto max-w-7xl px-4 py-12">
        {/* Hero Section */}
        <section className="py-20 text-center">
          <h1 className="business-hero-title mb-6 text-5xl font-bold tracking-tight lg:text-6xl">
            Transform Your{" "}
            <span className="text-green-600">Healthcare Recruitment</span>
          </h1>
          <p className="business-hero-subtitle mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
            Connect with top medical professionals, streamline your hiring process, and build
            exceptional healthcare teams with our comprehensive recruitment platform.
          </p>
          <div className="business-hero-cta flex justify-center gap-4">
            <Button size="lg" className="rounded-full bg-green-600 px-8 hover:bg-green-700">
              Get Started
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full border-gray-300 hover:border-green-600 hover:bg-green-600 hover:text-white"
            >
              Schedule Demo
            </Button>
          </div>
        </section>

        {/* Stats Section */}
        <section className="mb-20 rounded-3xl bg-linear-to-r from-green-50 to-green-100/50 px-8 py-16">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="text-center">
              <h3 className="mb-2 text-5xl font-bold text-green-600">120k+</h3>
              <p className="text-lg text-muted-foreground">Healthcare Professionals</p>
            </div>
            <div className="text-center">
              <h3 className="mb-2 text-5xl font-bold text-green-600">120+</h3>
              <p className="text-lg text-muted-foreground">Hospitals & Clinics</p>
            </div>
            <div className="text-center">
              <h3 className="mb-2 text-5xl font-bold text-green-600">95%</h3>
              <p className="text-lg text-muted-foreground">Satisfaction Rate</p>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section ref={featuresRef} className="mb-20">
          <h2 className="mb-12 text-center text-4xl font-bold">Why Choose AyurGrade for Business</h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Feature 1 */}
            <div className="feature-card rounded-2xl border border-gray-200 bg-white p-8 transition-all hover:shadow-lg">
              <div className="mb-4 inline-block rounded-full bg-green-100 p-4">
                <LuUsers className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="mb-3 text-xl font-semibold">Access Top Talent</h3>
              <p className="text-muted-foreground">
                Connect with verified doctors, nurses, and medical staff actively seeking
                opportunities in your healthcare facility.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="feature-card rounded-2xl border border-gray-200 bg-white p-8 transition-all hover:shadow-lg">
              <div className="mb-4 inline-block rounded-full bg-green-100 p-4">
                <LuCalendar className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="mb-3 text-xl font-semibold">Streamlined Scheduling</h3>
              <p className="text-muted-foreground">
                Coordinate interviews, assessments, and onboarding seamlessly with our integrated
                calendar and communication tools.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="feature-card rounded-2xl border border-gray-200 bg-white p-8 transition-all hover:shadow-lg">
              <div className="mb-4 inline-block rounded-full bg-green-100 p-4">
                <LuShield className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="mb-3 text-xl font-semibold">Verified Credentials</h3>
              <p className="text-muted-foreground">
                All professionals undergo thorough credential verification and background checks,
                ensuring compliance and quality.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="feature-card rounded-2xl border border-gray-200 bg-white p-8 transition-all hover:shadow-lg">
              <div className="mb-4 inline-block rounded-full bg-green-100 p-4">
                <LuChartBar className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="mb-3 text-xl font-semibold">Analytics & Insights</h3>
              <p className="text-muted-foreground">
                Track hiring metrics, analyze recruitment performance, and make data-driven
                decisions with comprehensive analytics.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="feature-card rounded-2xl border border-gray-200 bg-white p-8 transition-all hover:shadow-lg">
              <div className="mb-4 inline-block rounded-full bg-green-100 p-4">
                <LuBriefcaseBusiness className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="mb-3 text-xl font-semibold">Employer Branding</h3>
              <p className="text-muted-foreground">
                Showcase your facility's culture, benefits, and opportunities to attract the best
                healthcare professionals.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="feature-card rounded-2xl border border-gray-200 bg-white p-8 transition-all hover:shadow-lg">
              <div className="mb-4 inline-block rounded-full bg-green-100 p-4">
                <LuUsers className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="mb-3 text-xl font-semibold">Dedicated Support</h3>
              <p className="text-muted-foreground">
                Get personalized support from our recruitment specialists who understand healthcare
                hiring challenges.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="mb-20 rounded-3xl bg-linear-to-r from-green-600 to-green-700 px-8 py-16 text-center text-white">
          <h2 className="mb-4 text-4xl font-bold">Ready to Transform Your Hiring?</h2>
          <p className="mb-8 text-lg opacity-90">
            Join 120+ healthcare facilities already using AyurGrade to build exceptional teams.
          </p>
          <div className="flex justify-center gap-4">
            <Button
              size="lg"
              className="rounded-full bg-white px-8 text-green-600 hover:bg-gray-100"
            >
              Contact Sales
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full border-white text-white hover:bg-white/10"
            >
              Learn More
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
}
