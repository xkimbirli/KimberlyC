"use client";

import { useState } from "react";
import { Archivo } from "next/font/google";
import NavBar from "../Components/NavBar/page";

// "wdth" lets the headline stretch wide, like the reference
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"] });

const EMAIL = "Kimberlynicolecabaylo@gmail.com";

const details = [
  { label: "Based in", value: "San Mateo, Rizal, Philippines" },
  { label: "Open to", value: "Full-time roles and projects" },
  { label: "Replies", value: "Within 1 to 2 days" },
];

const wide = { fontStretch: "125%" };

const focusRing =
  "focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#d8d2ce]";

export default function ContactMe() {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    setTimeout(() => setStatus("idle"), 2500);
  }

  return (
    <div className={`${archivo.className} min-h-screen bg-[#131313] text-[#d8d2ce]`}>
      <style>{`
        @keyframes slide { to { transform: translateX(-50%); } }
        .ticker { animation: slide 25s linear infinite; }
        .spin-slow { animation: spin 12s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
        @media (prefers-reduced-motion: reduce) {
          .ticker, .spin-slow { animation: none; }
        }
      `}</style>

      <main className="w-full overflow-x-clip">
        {/* Stays at the top while scrolling */}
        <div className="sticky top-0 z-50 bg-[#131313]">
          <NavBar />
        </div>

        {/* Hero: big type behind, your photo on the right */}
        <section className="relative min-h-[40rem] lg:min-h-screen">
          <h1
            style={wide}
            className="px-4 pt-6 text-[clamp(2.5rem,12vw,12rem)] font-black uppercase leading-[0.88] tracking-tight sm:px-8"
          >
            <span className="block">Contact</span>
            <span className="block">
              me{" "}
              <span aria-hidden="true" className="spin-slow inline-block font-normal">
                *
              </span>
            </span>
            <span className="block">&amp; say hi</span>
          </h1>

          {/* Use a cut-out PNG (transparent background) at /public/KIM.png */}
          <img
            src="/KIM.png"
            alt="Kim"
            className="pointer-events-none absolute bottom-0 right-0 z-10 h-[70%] max-w-[85%] object-contain object-right-bottom grayscale sm:right-8 lg:h-[70%] lg:max-w-[50%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 z-10 h-40 bg-gradient-to-t from-[#131313] to-transparent"
          />
        </section>

        {/* Moving strip */}
        <div aria-hidden="true" className="overflow-hidden bg-[#d8d2ce] py-4 text-[#131313]">
          <div className="ticker flex w-max">
            {[0, 1].map((copy) => (
              <p
                key={copy}
                style={wide}
                className="whitespace-nowrap text-2xl font-black uppercase sm:text-4xl"
              >
                {"Open to work * Let’s talk * Open to work * Let’s talk * ".replace(/\*/g, "✳\uFE0E")}
              </p>
            ))}
          </div>
        </div>

        {/* Email */}
        <section className="px-4 py-24 sm:px-8">
          <h2 style={wide} className="text-4xl font-black uppercase leading-none sm:text-7xl">
            Get in touch
          </h2>

          {/* Plain text, not a link */}
          <p className="mt-10 break-all border-y-2 border-[#d8d2ce] py-8 text-xl font-bold sm:px-4 sm:text-4xl">
            {EMAIL}
          </p>

          <button
            type="button"
            onClick={copyEmail}
            className={`mt-6 rounded-full border-2 border-[#d8d2ce] px-8 py-3 font-bold uppercase transition-colors hover:bg-[#d8d2ce] hover:text-[#131313] ${focusRing}`}
          >
            {status === "copied" ? "Email copied" : "Copy email"}
          </button>
          <p role="status" className="mt-3 min-h-6 text-sm">
            {status === "failed" && `Couldn’t copy. My email is ${EMAIL}`}
          </p>

          <dl className="mt-12">
            {details.map((item) => (
              <div
                key={item.label}
                className="flex flex-col gap-2 border-b border-[#d8d2ce]/30 py-6 md:flex-row md:items-baseline md:justify-between"
              >
                <dt className="text-[#d8d2ce]/60">{item.label}</dt>
                <dd style={wide} className="text-2xl font-extrabold uppercase md:text-right md:text-4xl">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
    </div>
  );
}