"use client";
import Link from "next/link";
import { motion } from "framer-motion";

const cards = [
  {
    gif: "/images/homepage/books.gif",
    title: "Skill Library",
    text: "Access our extensive library of skill assessments covering technical, professional, and soft skills for comprehensive candidate evaluation.",
    rotate: -6,
    delay: 0,
  },
  {
    gif: "/images/homepage/guard.gif",
    title: "Secure Testing",
    text: "Our testing is done in secure content-aware environments. Candidates are authenticated through multiple identification layers including biometric verification such as facial recognition, security numbers, which are then periodically validated throughout the test.",
    rotate: 0,
    delay: 0.15,
  },
  {
    gif: "/images/homepage/dollar.gif",
    title: "Flexible Pricing",
    text: "Our pricing model is designed to scale with your needs. Pay only for what you use with our credit-based system. Larger organizations can benefit from our Enterprise plan with unlimited testing and custom features.",
    rotate: 6,
    delay: 0.3,
  },
];

export default function WhyChooseSection() {
  return (
    <section className="py-12 text-white relative overflow-hidden bg-[#001a5c]">
      {/* One continuous blue background (no white gap) */}
      <img
        src="/images/homepage/why_choose_banner_2.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 flex justify-center items-center opacity-30 pointer-events-none">
        <img src="/images/homepage/home_globe.gif" alt="" aria-hidden="true" className="w-full max-w-2xl" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <h2 className="text-3xl font-bold text-center mb-2">
          Why Choose{" "}
          <span>
            Skill<span className="text-[#f73e5d]">Kwiz</span>
          </span>{" "}
          ?
        </h2>
        <p className="text-center max-w-3xl mx-auto mb-10 text-sm">
          Discover our unique value propositions designed to enhance your
          recruitment strategy.
          <br />
          Experience the difference SkillKwiz can make in your organization.
        </p>

        {/* Cards: all three fully visible, gentle tilt, auto height */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-stretch mb-12 px-2">
          {cards.map((c) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 40, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: c.rotate }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: c.delay }}
              whileHover={{ rotate: 0, y: -8 }}
              className="bg-white rounded-xl p-6 text-black shadow-xl flex flex-col"
            >
              <div className="flex justify-center mb-4">
                <div className="w-20 h-20 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden">
                  {/* animated GIF - plays natively */}
                  <img src={c.gif} alt="" aria-hidden="true" className="w-16 h-16 object-contain" />
                </div>
              </div>
              <h3 className="text-[#00418d] text-xl font-bold text-center mb-3">{c.title}</h3>
              <p className="text-gray-700 text-center text-sm leading-relaxed">{c.text}</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center relative z-20">
          <h3 className="text-2xl font-bold mb-3">Join the Talent Revolution</h3>
          <p className="max-w-2xl mx-auto mb-6 text-sm">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center justify-center bg-[#f7d03e] text-black px-8 py-3 rounded-md font-medium hover:bg-opacity-90 transition-all"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}
