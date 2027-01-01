"use client";

import { useState } from "react";
import { Archivo, Michroma } from "next/font/google";
import NavBar from "../Components/NavBar/page";
import GhostCursor from "@/components/GhostCursor";

const archivo = Archivo({ subsets: ["latin"] });
const michroma = Michroma({ subsets: ["latin"], weight: "400" });

const EMAIL = "Kimberlynicolecabaylo@gmail.com";

const details = [
  { label: "Based in", value: "San Mateo, Rizal, Philippines" },
  { label: "Open to", value: "Full-time roles and projects" },
  { label: "Replies", value: "Within 1 to 2 days" },
];

// TODO: replace with your own profile names
const contacts = [
  { label: "LinkedIn", value: "Kimberly C." },
  { label: "Facebook", value: "Kimberly Cabaylo" },
];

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
      {/* Ghost cursor covers the screen and never blocks clicks */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-40">
        <GhostCursor color="#d8d2ce" />
      </div>

      <main className="w-full overflow-x-clip">
        {/* Stays at the top while scrolling */}
        <div className="sticky top-0 z-50 bg-[#131313]">
          <NavBar />
        </div>

        {/* Email */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-8 sm:py-24">
          <h1
            className={`${michroma.className} text-3xl uppercase leading-tight sm:text-6xl lg:text-7xl`}
          >
            Get in touch
          </h1>

          <div className="mt-12 grid gap-12 lg:grid-cols-2">
            {/* Left: email as plain text, not a link */}
            <div className="min-w-0">
              <p className="font-mono text-xs uppercase tracking-widest text-[#d8d2ce]/60">
                Direct line
              </p>
              <p className="mt-3 break-all text-xl sm:text-3xl lg:text-2xl xl:text-3xl">{EMAIL}</p>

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
            </div>

            {/* Right: plain table, nothing clickable */}
            <table className="w-full self-start border-t border-[#d8d2ce]/30">
              <caption className="sr-only">Contact details</caption>
              <tbody>
                {contacts.map((item) => (
                  <tr key={item.label} className="border-b border-[#d8d2ce]/30">
                    <th scope="row" className="py-5 pr-4 text-left text-lg font-bold sm:text-2xl">
                      {item.label}
                    </th>
                    <td className="break-all py-5 text-right font-mono text-xs tracking-wider text-[#d8d2ce]/70 sm:text-sm">
                      {item.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <dl className="mt-16 border-t border-[#d8d2ce]/30">
            {details.map((item) => (
              <div
                key={item.label}
                className="flex flex-col gap-2 border-b border-[#d8d2ce]/30 py-6 md:flex-row md:items-baseline md:justify-between"
              >
                <dt className="text-lg font-bold sm:text-2xl">{item.label}</dt>
                <dd className="font-mono text-xs tracking-wider text-[#d8d2ce]/70 sm:text-sm md:text-right">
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