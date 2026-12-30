/* eslint-disable @next/next/no-img-element */
import { Archivo, Source_Sans_3 } from "next/font/google";
import NavBar from "./Components/NavBar/page";
import BadgeLanyard from "@/components/BadgeLanyard";

const heading = Archivo({ subsets: ["latin"], axes: ["wdth"] });
const sans = Source_Sans_3({ subsets: ["latin"] });

// Edit your details here
const me = {
  first: "Kimberly",
  last: "Cabaylo",
  photo: "/KNCC (1).png", // put a transparent PNG cutout in /public
  title: ["QUALITY", "ASSURANCE", "ANALYST"],
  about:
    "Information Technology graduate with experience in quality assurance, project management, business analysis, and UI/UX design. Skilled in manual, unit, functional, non-functional, regression, sanity, exploratory, ad-hoc, and user acceptance testing (UAT), as well as retesting. Focused on finding issues and reporting defects clearly so teams can fix them quickly. Has worked as a Project Manager/Business Analyst on software projects, and also as a UI/UX and graphic designer, bringing an understanding of both user needs and team goals to every project. Familiar with Jira, Playwright, Mabl, Figma, Canva, and CapCut, and comfortable working in Agile teams. Curious about using AI tools to speed up testing, enjoys finding better ways to get work done, and is eager to keep learning and growing.",
};

export default function Home() {
  return (
    <div className={`${sans.className} min-h-screen bg-[#141212] text-[#d9d3d0]`}>
      <main className="w-full overflow-x-clip">
        {/* Stays at the top while scrolling */}
        {/* Stays at the top while scrolling */}
        <div className={`${heading.className} sticky top-0 z-50 bg-[#131313] text-[#d8d2ce]`}>
          <NavBar />
        </div>

        {/* Hero: huge stacked title behind the photo */}
        <section className="relative flex h-[calc(100svh-4.5rem)] min-h-[560px] flex-col overflow-hidden px-3 pb-4 pt-3 sm:px-5">
          <h1 aria-label={me.title.join(" ")} className="flex min-h-0 flex-1 flex-col justify-start gap-2 ">
            {me.title.map((word) => (
              <svg key={word} aria-hidden viewBox="0 0 1000 124" preserveAspectRatio="none" className="block h-auto w-full fill-current sm:h-0 sm:flex-1">
                <text x="0" y="123" textLength="1000" lengthAdjust="spacingAndGlyphs" fontSize="170" className={heading.className} style={{ fontWeight: 900, fontStretch: "125%" }}>
                  {word}
                </text>
              </svg>
            ))}
          </h1>

          <img
            src={me.photo}
            alt={`${me.first} ${me.last}`}
            className="pointer-events-none absolute bottom-0 left-1/2 z-10 h-[68%] w-full max-w-none -translate-x-1/2 object-contain object-bottom grayscale sm:h-[88%]"
          />
          <div aria-hidden className="absolute inset-x-0 bottom-0 z-10 h-40 bg-gradient-to-t from-[#141212] to-transparent" />

        </section>

        {/* About with swinging ID badge */}
        <section id="about" className="relative w-full scroll-mt-[4.5rem] border-t border-[#d9d3d0]/30 sm:min-h-[max(500px,calc(100svh-4.5rem))]">
          <BadgeLanyard first={me.first} last={me.last} photo={me.photo} fontFamily={heading.style.fontFamily} />
          <div className="mx-auto grid max-w-5xl items-center gap-6 px-5 pb-12 sm:min-h-[inherit] sm:grid-cols-2 sm:gap-10 sm:px-12 sm:pb-0">
            <div className="h-[520px] sm:h-0" /> {/* keeps space for the card */}
            <div>
              <h2 className={`${heading.className} text-4xl font-black uppercase sm:text-5xl`} style={{ fontStretch: "125%" }}>Meet {me.first}</h2>
              <p className="mt-4 hyphens-auto text-justify text-lg leading-8">{me.about}</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}