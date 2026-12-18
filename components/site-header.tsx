"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="w-full fixed top-0 left-0 z-50 pointer-events-none">
      <div className="max-w-6xl mx-auto px-3 flex items-start justify-between gap-3">
        {/* Logo - always visible (icon + SkillKwiz + tagline) */}
        <Link
          href="/"
          aria-label="SkillKwiz home"
          className="pointer-events-auto bg-white rounded-b-2xl shadow-lg px-4 py-2 flex items-center"
        >
          <Image
            src="/images/skillkwiz-logo.svg"
            alt="SkillKwiz - How much do you know?"
            width={229}
            height={64}
            priority
            unoptimized
            className="h-12 md:h-14 w-auto"
          />
        </Link>

        {/* Desktop navigation */}
        <nav className="pointer-events-auto hidden md:flex items-center bg-[#335f92] text-white rounded-b-3xl shadow-lg px-4">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`relative group py-4 px-4 text-sm lg:text-base transition-all ${
                pathname === l.href ? "text-yellow-400 font-semibold" : "text-white"
              }`}
            >
              <span>{l.label}</span>
              <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
            </Link>
          ))}
        </nav>

        {/* Mobile menu button */}
        <button
          className="pointer-events-auto md:hidden mt-3 bg-[#335f92] text-white rounded-full p-2 shadow-lg"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="pointer-events-auto md:hidden absolute top-[72px] right-3 w-56 bg-[#335f92] rounded-2xl shadow-xl py-2">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setIsMenuOpen(false)}
              className={`block px-5 py-3 text-lg ${
                pathname === l.href ? "text-yellow-400 font-semibold" : "text-white"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
