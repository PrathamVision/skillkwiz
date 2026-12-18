"use client";
import Image from "next/image";
import { motion } from "framer-motion";

function Photo({
  src,
  alt,
  className,
  rotate,
  delay,
}: {
  src: string;
  alt: string;
  className: string;
  rotate: number;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay }}
      whileHover={{ scale: 1.05, zIndex: 30 }}
      className={`absolute w-[56%] aspect-[350/521] ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        width={350}
        height={521}
        className="w-full h-full object-contain"
      />
    </motion.div>
  );
}

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-10 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left images */}
          <div className="relative w-full md:w-[34%] h-[380px] md:h-[440px]">
            <Photo src="/images/homepage/skills_1.png" alt="Professional working at night" rotate={-8} delay={0} className="top-0 left-0 z-10" />
            <Photo src="/images/homepage/skills_2.png" alt="Professional in tech environment" rotate={5} delay={0.15} className="bottom-0 right-0 z-20" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full md:w-[32%] text-center z-20"
          >
            <h2 className="text-3xl font-bold text-[#00418d] mb-4">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-gray-700">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </motion.div>

          {/* Right images */}
          <div className="relative w-full md:w-[34%] h-[380px] md:h-[440px]">
            <Photo src="/images/homepage/skills_3.png" alt="Professional at workstation" rotate={8} delay={0.1} className="top-0 right-0 z-10" />
            <Photo src="/images/homepage/skills_4.png" alt="Business professional looking at digital interface" rotate={-5} delay={0.25} className="bottom-0 left-0 z-20" />
          </div>
        </div>
      </div>
    </section>
  );
}