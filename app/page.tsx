"use client";
import Image from "next/image";
import Link from "next/link";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Banner carousel (4 slides) - sits below the fixed header */}
      <LetterCarousel />

      {/* Tag */}
      <div className="relative">
        <div className="bg-[#f6c648] text-[#00418d] py-3 px-6 inline-block transform skew-x-12 -ml-4">
          <div className="transform -skew-x-12 pl-4">
            <h2 className="text-lg md:text-xl font-bold">
              SkillKwiz – Verified Skills, Simplified Hiring
            </h2>
          </div>
        </div>
      </div>

      {/* Hero video */}
      <section className="relative w-full min-h-[420px] md:h-[70vh] text-white overflow-hidden mt-6">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/homepage/banner_video_poster.jpg"
        >
          <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[#00123a]/40" />
        <div className="max-w-7xl mx-auto px-6 py-10 relative z-10 h-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center h-full">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Assessments in Secure Centers
              </h1>
              <Link
                href="/services"
                className="inline-flex items-center justify-center bg-[#f73e5d] text-white px-8 py-3 rounded-full font-medium hover:bg-opacity-90 transition-all"
              >
                Get Started
              </Link>
            </div>
            <div className="flex justify-center items-center">
              <Image
                src="/images/homepage/home_globe.gif"
                alt="SkillKwiz assessment platform"
                width={600}
                height={400}
                unoptimized
                className="w-full max-w-md h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="bg-white relative">
        <AuthenticateSkillsSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <LoginSection />
      </div>
    </div>
  );
}
