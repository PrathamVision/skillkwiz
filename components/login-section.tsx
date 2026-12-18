"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle } from "lucide-react";

type Mode = "signin" | "signup";

const inputCls =
  "w-full bg-gray-200 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]";

export default function LoginSection() {
  const [mode, setMode] = useState<Mode>("signin");
  const [done, setDone] = useState<string | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setDone(mode === "signin" ? "Signed in successfully!" : "Thank you for signing up! Your account has been created.");
  };

  return (
    <section className="py-12 bg-[#000c2a]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-lg overflow-hidden shadow-xl flex flex-col md:flex-row">
          {/* Left: light image (replaces the old "Skill Assessment Library" graphic) */}
          <div className="w-full md:w-1/2 bg-gradient-to-b from-white to-[#eaf3ff] p-8 flex flex-col items-center justify-center text-center">
            <Image
              src="/images/homepage/call-center.png"
              alt="SkillKwiz assessment team"
              width={560}
              height={278}
              className="w-full max-w-sm h-auto"
            />
            <h3 className="mt-4 text-2xl font-bold text-[#00418d]">Verified Skills, Simplified Hiring</h3>
            <p className="mt-2 text-sm text-gray-600 max-w-xs">
              Sign in or create an account to schedule assessments and view verified reports.
            </p>
          </div>

          {/* Right: Sign in / Sign up */}
          <div className="w-full md:w-1/2 bg-[#00418d] p-8 flex items-center">
            <div className="w-full">
              {done ? (
                <div className="text-center text-white py-10">
                  <CheckCircle className="w-14 h-14 mx-auto text-green-400 mb-4" />
                  <p className="text-lg font-semibold mb-6">{done}</p>
                  <Link href="/services" className="inline-block bg-[#f73e5d] px-8 py-2.5 rounded-md font-medium">
                    Continue
                  </Link>
                </div>
              ) : (
                <>
                  <div className="flex gap-6 mb-6 border-b border-white/30">
                    {(["signin", "signup"] as Mode[]).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMode(m)}
                        className={`pb-2 text-lg font-bold -mb-px border-b-2 ${
                          mode === m ? "text-white border-[#f73e5d]" : "text-white/60 border-transparent"
                        }`}
                      >
                        {m === "signin" ? "Sign In" : "Sign Up"}
                      </button>
                    ))}
                  </div>

                  <form className="space-y-4" onSubmit={submit}>
                    {mode === "signup" && (
                      <input type="text" required placeholder="Full Name" className={inputCls} />
                    )}
                    <input type="email" required placeholder="Email" className={inputCls} />
                    <input type="password" required placeholder="Password" className={inputCls} />
                    {mode === "signup" && (
                      <input type="password" required placeholder="Confirm Password" className={inputCls} />
                    )}

                    {mode === "signin" ? (
                      <div className="flex items-center justify-between text-white text-sm">
                        <label className="flex items-center">
                          <input type="checkbox" className="h-4 w-4 mr-2" /> Remember me
                        </label>
                        <a href="#" className="hover:underline">Forget Password?</a>
                      </div>
                    ) : (
                      <label className="flex items-center text-white text-sm">
                        <input type="checkbox" required className="h-4 w-4 mr-2" /> I agree to the Terms &amp; Privacy Policy
                      </label>
                    )}

                    <button type="submit" className="w-full bg-[#f73e5d] text-white p-3 rounded-md font-medium hover:opacity-90 transition-all">
                      {mode === "signin" ? "Sign In" : "Sign Up"}
                    </button>

                    <p className="text-center text-white text-sm">
                      {mode === "signin" ? "New to SkillKwiz? " : "Already have an account? "}
                      <button type="button" className="underline font-semibold" onClick={() => setMode(mode === "signin" ? "signup" : "signin")}>
                        {mode === "signin" ? "Sign up" : "Sign in"}
                      </button>
                    </p>

                    <div className="text-center text-white">
                      <p className="mb-2">— Or {mode === "signin" ? "Login" : "Sign up"} with —</p>
                      <div className="flex justify-center space-x-4">
                        <button type="button" aria-label="Google" className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                          <svg width="20" height="20" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.5-4.1 7-10.2 7-17.6z"/><path fill="#FBBC05" d="M10.5 28.7A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.2.8-4.7l-7.9-6.1A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.8l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>
                        </button>
                        <button type="button" aria-label="Apple" className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="#000"><path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.6-1.2-1.7-3-1.9-3.6-1.9-1.5-.2-3 .9-3.8.9-.8 0-2-.9-3.3-.8-1.7 0-3.3 1-4.1 2.5-1.8 3.1-.5 7.600 1.3 10.100.9 1.2 1.9 2.6 3.2 2.5 1.3-.1 1.8-.8 3.3-.8 1.500 0 2 .8 3.3.8 1.4 0 2.3-1.2 3.1-2.4 1-1.4 1.4-2.8 1.4-2.9-.1 0-2.8-1.100-2.9-4.400zM14 5.400c.7-.8 1.2-2 1-3.2-1 0-2.3.7-3 1.500-.7.700-1.2 1.9-1.100 3.1 1.100.1 2.3-.6 3.1-1.4z"/></svg>
                        </button>
                      </div>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
