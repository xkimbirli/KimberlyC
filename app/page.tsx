/* eslint-disable @next/next/no-img-element */
import { Archivo, DM_Mono, Instrument_Sans } from "next/font/google";
import NavBar from "./Components/NavBar/page";
import BadgeLanyard from "@/components/BadgeLanyard";

const heading = Archivo({ subsets: ["latin"], axes: ["wdth"] });
const sans = Instrument_Sans({ subsets: ["latin"] });
const mono = DM_Mono({ subsets: ["latin"], weight: "400" });

// Edit your details here
const me = {
  first: "Kimberly",
  last: "Cabaylo",
  photo: "/KNCC (1).png", // put a transparent PNG cutout in /public
  title: ["QUALITY", "ASSURANCE", "ANALYST"],
  headline: "I am an Information Technology graduate focused on quality assurance.",
  lead: "I like finding issues early and reporting them clearly, so teams can fix them quickly.",
  about:
    "I do manual, functional, regression, exploratory and user acceptance testing, and work with Jira, Playwright, Mabl and Figma in Agile teams. My background as a Project Manager/Business Analyst and UI/UX designer helps me understand both user needs and team goals.",
  details: [
    ["Base", "Philippines"],
    ["Focus", "Quality Assurance"],
    ["Also", "PM / BA, UI/UX Design"],
    ["Languages", "English, Filipino"],
  ],
};

export default function Home() {
  return (
    <div className={`${sans.className} min-h-screen bg-[#141212] text-[#d9d3d0]`}>
      <main className="w-full overflow-x-clip">
        {/* Stays at the top while scrolling */}
        <div className={`${heading.className} sticky top-0 z-50 bg-[#131313] text-[#d8d2ce]`}>
          <NavBar />
        </div>

        {/* Hero: huge stacked title behind the photo */}
        <section className="relative flex h-[calc(100svh-4.5rem)] min-h-[560px] flex-col overflow-hidden px-3 pb-4 pt-3 sm:px-5">
          <h1 aria-label={me.title.join(" ")} className="flex min-h-0 flex-1 flex-col justify-start gap-2">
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
        <section id="about" className="relative w-full scroll-mt-[4.5rem] border-t border-[#d9d3d0]/15 sm:min-h-[max(500px,calc(100svh-4.5rem))]">
          <BadgeLanyard first={me.first} last={me.last} photo={me.photo} fontFamily={heading.style.fontFamily} />
          <div className="mx-auto grid w-full max-w-[1600px] items-center gap-6 px-5 pb-16 sm:min-h-[inherit] sm:grid-cols-[2fr_3fr] sm:gap-10 sm:px-12 sm:py-20">
            <div className="h-[520px] sm:h-0" /> {/* keeps space for the card */}

            <div>
              <h2 className={`${heading.className} text-4xl font-light uppercase text-[#ebe5da] lg:text-7xl`} style={{ fontStretch: "125%" }}>
                Briefing
              </h2>

              <p className="mt-10 text-xl leading-snug text-[#ebe5da] xl:whitespace-nowrap xl:text-[clamp(1.25rem,1.55vw,1.65rem)]">
                {me.headline}
              </p>
              <p className="mt-6 text-xl leading-snug text-[#ebe5da]">{me.lead}</p>
              <p className="mt-5 text-base leading-7 text-[#928c83]">{me.about}</p>

              <dl className="mt-10 border-t border-[#d9d3d0]/15">
                {me.details.map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between gap-6 border-b border-[#d9d3d0]/15 py-4">
                    <dt className={`${mono.className} text-xs uppercase tracking-[0.2em] text-[#928c83]`}>{label}</dt>
                    <dd className="text-right text-base text-[#ebe5da]">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}