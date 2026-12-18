"use client";
import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface Slide {
  title: string;
  heading: string;
  description: string;
  image: string;
  alt: string;
}

// The 4 banner slides (same order/text as the live SkillKwiz site)
const slides: Slide[] = [
  {
    title: "Skill Assessment",
    heading: "The World's Largest Skill Assessment Library",
    description: "Evaluate your knowledge with our comprehensive skill tests",
    image: "/images/banners/skill-assessment.jpg",
    alt: "Skill Assessment",
  },
  {
    title: "Quiz Excellence",
    heading: "Interactive Quizzes",
    description: "Interactive quizzes designed by industry experts",
    image: "/images/banners/quiz-excellence.jpg",
    alt: "Quiz Excellence",
  },
  {
    title: "Learning Journey",
    heading: "Grow With Every Test",
    description: "Continuous improvement through personalized feedback",
    image: "/images/banners/learning-journey.jpg",
    alt: "Learning Journey",
  },
  {
    title: "Hiring Simplified",
    heading: "Verified Skills, Simplified Hiring",
    description: "Connect verified skills with the right opportunities",
    image: "/images/banners/hiring-simplified.jpg",
    alt: "Hiring Simplified",
  },
];

export default function LetterCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(
    () => setCurrent((p) => (p + 1) % slides.length),
    []
  );
  const prev = () => setCurrent((p) => (p - 1 + slides.length) % slides.length);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, [paused, next]);

  return (
    <section
      className="relative w-full bg-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      {/* The pt-* keeps every banner BELOW the fixed header */}
      <div className="relative max-w-6xl mx-auto px-4 pt-24 md:pt-28 pb-10">
        <div className="relative h-[420px] md:h-[520px] w-full overflow-hidden rounded-xl">
          {slides.map((s, i) => (
            <div
              key={s.title}
              aria-hidden={i !== current}
              className={`absolute inset-0 flex flex-col items-center transition-opacity duration-700 ease-in-out ${
                i === current ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <h3 className="text-3xl md:text-5xl font-extrabold text-center bg-gradient-to-r from-[#00418d] via-[#6b8cb0] to-[#f6c648] bg-clip-text text-transparent pb-1">
                {s.title}
              </h3>
              <p className="mt-2 text-center text-[#272727] text-sm md:text-lg font-medium px-10">
                {s.heading}
              </p>
              <p className="text-center text-gray-600 text-xs md:text-sm px-10">
                {s.description}
              </p>
              <div className="relative flex-1 w-full mt-3">
                <Image
                  src={s.image}
                  alt={s.alt}
                  fill
                  sizes="(max-width: 1152px) 100vw, 1152px"
                  priority={i === 0}
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={prev}
          className="absolute left-6 top-1/2 translate-y-2 z-20 bg-white/90 hover:bg-white p-2 rounded-full shadow-md"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-6 w-6 text-[#00418d]" />
        </button>
        <button
          onClick={next}
          className="absolute right-6 top-1/2 translate-y-2 z-20 bg-white/90 hover:bg-white p-2 rounded-full shadow-md"
          aria-label="Next slide"
        >
          <ChevronRight className="h-6 w-6 text-[#00418d]" />
        </button>

        <div className="flex justify-center gap-2 mt-4">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2.5 rounded-full transition-all ${
                i === current ? "bg-[#f73e5d] w-8" : "bg-gray-300 w-2.5"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
