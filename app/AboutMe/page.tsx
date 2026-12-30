import { Archivo } from "next/font/google";
import NavBar from "../Components/NavBar/page";

// Wide grotesque font, similar to the sample. "wdth" lets headings stretch wider.
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"] });
const wide = "font-extrabold uppercase [font-stretch:125%]";

// Put your two photos in the /public folder, then match these names.
const HERO_PHOTO = "/White.png";
const PROFILE_PHOTO = "/niki.jpg";

const designTools = ["Figma", "Canva", "CapCut", "Photoshop"];
const devTools = ["VS Code", "GitHub", "Playwright", "Mabl", "Postman", "Jira"];
const toolGroups = [
  ["Design tools", designTools],
  ["Dev and testing tools", devTools],
] as const;
const tools = [...devTools, ...designTools];
const WORK_PHOTO = "/niki.jpg";

// 1 = solid square, 2 = see-through square, 0 = empty (6 columns x 6 rows)
const squares = "120010201000120200210001102020210102".split("").map(Number);
const shades = ["", "bg-[#121212]", "bg-[#121212]/45"];

// Software Testing Life Cycle (STLC), in simple words
const steps = [
  ["Understand the requirements", "I learn what the feature should do and ask about anything unclear."],
  ["Plan the testing", "I decide what to test, how to test it and how much time it needs."],
  ["Write test cases", "I list the steps, test data and expected results."],
  ["Set up the environment", "I check that the app, accounts and data are ready for testing."],
  ["Run the tests", "I test, report defects clearly and retest after fixes."],
  ["Wrap up", "I summarize the results and note what to improve next time."],
];

// Colors: black #121212, off-white #d8d3ce, gray #3a3836
// [label, grid position, box style, color]
const gray = "bg-[#3a3836] text-[#d8d3ce]";
const dark = "bg-[#1c1b1a] text-[#d8d3ce] border-2 border-[#d8d3ce]";
const light = "bg-[#d8d3ce] text-[#121212]";
const goals = [
  ["Deliver quality products.", "lg:col-start-1 lg:row-start-1 lg:row-span-3", "tall", gray],
  ["Prevent and find problems early.", "lg:col-start-2 lg:row-start-1", "wide", light],
  ["Improve the user experience.", "lg:col-start-2 lg:row-start-2", "wide", dark],
  ["Communicate clearly.", "lg:col-start-2 lg:row-start-3", "wide", light],
  ["Work well as a team.", "lg:col-start-3 lg:row-start-1 lg:row-span-2", "tall", gray],
  ["Improve the process.", "lg:col-start-4 lg:row-start-1 lg:row-span-2", "tall", light],
  ["Keep learning.", "sm:col-span-2 lg:col-start-3 lg:row-start-3", "wide", dark],
] as const;

export default function AboutMe() {
  return (
    <div className={`${archivo.className} min-h-screen bg-[#121212] text-[#d8d3ce]`}>
      <main className="min-h-screen w-full overflow-clip bg-[#121212]">
        {/* Sticky navbar */}
        <div className="sticky top-0 z-50 bg-[#121212]">
          <NavBar />
        </div>

        {/* Hero */}
        <section className="relative isolate overflow-hidden bg-gradient-to-r from-[#3a3836] to-[#121212]">
          {/* large black and white photo behind the text */}
          <img
            src={HERO_PHOTO}
            alt="Kimberly Nicole"
            className="absolute bottom-0 right-0 -z-10 h-full w-full object-cover object-top opacity-40 grayscale contrast-125 md:w-3/4"
          />
          {/* fade so the text stays readable */}
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#121212] via-[#121212]/30 to-transparent" />

          <div className="mx-auto flex min-h-[40rem] max-w-6xl flex-col justify-between gap-12 px-6 py-10 sm:px-12">
            <h1 className={`${wide} text-[#d8d3ce]`}>
              <span className="block text-2xl">Hi, I’m Kim</span>
              <span className="mt-3 block text-[15vw] leading-[0.85] lg:text-[10rem]">
                QA
                <br />
                Analyst
              </span>
            </h1>

            <div className="grid max-w-3xl gap-6 text-sm leading-6 sm:grid-cols-2">
              <p>
                I graduated in Information Technology from the Polytechnic University of the
                Philippines – Quezon City. For my OJT, I interned at Software Research Group (SRG),
                where I was an Internal Lead and a member of the QA team. I also gained experience
                in project management and business analysis.
              </p>
              <p>
                I have done manual, unit, functional, non-functional, regression, sanity,
                exploratory, and user acceptance testing (UAT), as well as retesting,
                and reported defects in Agile teams. I have also worked with Playwright and
                Mabl for test automation.
              </p>
            </div>
          </div>
        </section>

        {/* Tools strip */}
        <ul className="flex justify-between gap-6 overflow-x-auto whitespace-nowrap bg-[#d8d3ce] px-6 py-6 text-sm font-semibold text-[#121212]">
          {tools.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>

        {/* About */}
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 sm:px-12 md:grid-cols-2">
          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full border-[14px] border-dashed border-[#d8d3ce]/60" />
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-3xl border-2 border-[#d8d3ce]" />
            <img
              src={PROFILE_PHOTO}
              alt="Kimberly Nicole portrait"
              className="relative aspect-[4/5] w-full rounded-3xl border border-[#d8d3ce]/20 bg-[#1c1b1a] object-cover"
            />
          </div>

          <div>
            <h2 className={`${wide} text-3xl text-[#d8d3ce]`}>
              I’m also a UI/UX & Graphic Designer
            </h2>
            <p className="mt-6 leading-7">
               Aside from working in QA, I also work as a UI/UX and system designer, and as a
              graphic designer for an online shop. I use Figma, Canva, and CapCut to create
              content, and I enjoy the creative side of this work.
            </p>
          </div>
        </section>

        {/* How I work */}
        <section className="grid bg-[#d8d3ce] text-[#121212] md:grid-cols-2">
          <div className="px-6 py-12 sm:px-12">
            <h2 className={`${wide} text-3xl`}>How I work</h2>
            <ol className="mt-8 max-w-md">
              {steps.map(([title, text], i) => (
                <li key={title} className="relative pb-7 pl-14 last:pb-0">
                  {i < steps.length - 1 && (
                    <span aria-hidden className="absolute bottom-0 left-[1.1rem] top-9 w-px bg-[#121212]/40" />
                  )}
                  <span className="absolute left-0 top-0 flex h-9 w-9 items-center justify-center rounded-full bg-[#121212] font-bold text-[#d8d3ce]">
                    {i + 1}
                  </span>
                  <h3 className="text-lg font-bold">{title}</h3>
                  <p className="mt-1 leading-7">{text}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="relative min-h-[26rem]">
            <img
              src={WORK_PHOTO}
              alt="Kimberly Nicole at work"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div aria-hidden className="absolute inset-0 grid grid-cols-6 grid-rows-6">
              {squares.map((shade, i) => (
                <span key={i} className={`border border-[#d8d3ce]/15 ${shades[shade]}`} />
              ))}
            </div>
          </div>
        </section>

        {/* Tools */}
        <section className="overflow-x-auto px-6 py-14 sm:px-12">
          <div className="mx-auto flex w-max divide-x-2 divide-[#d8d3ce]">
            {toolGroups.map(([heading, list]) => (
              <div key={heading} className="px-6 first:pl-0 last:pr-0">
                <h2 className={`${wide} text-center text-lg text-[#d8d3ce]`}>
                  <span className="text-[#d8d3ce]">✳</span> {heading}
                </h2>
                <ul className="mt-6 flex gap-3">
                  {list.map((tool) => (
                    <li key={tool} className="flex w-20 flex-col items-center gap-3">
                      <span aria-hidden className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#d8d3ce] bg-[#1c1b1a] text-xl font-extrabold text-[#d8d3ce]">
                        {tool.slice(0, 2)}
                      </span>
                      <span className="text-sm font-semibold">{tool}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Goals */}
        <section className="relative flex flex-col justify-center overflow-hidden border-t-2 border-[#d8d3ce]/15 px-6 py-14 sm:px-12 lg:min-h-screen">
          {/* decorations, same style as the circles above */}
          <div aria-hidden className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[repeating-linear-gradient(to_bottom,#d8d3ce_0_2px,transparent_2px_14px)] opacity-20" />
          <div aria-hidden className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full border-[14px] border-dashed border-[#d8d3ce]/40" />

          <div className="relative mx-auto w-full max-w-6xl">
            <h2 className={`${wide} text-center text-3xl text-[#d8d3ce] sm:text-5xl`}>My goals</h2>
            <p className="mt-3 text-center leading-7">What I’m working toward next.</p>

            <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:min-h-[60vh] lg:grid-cols-[1fr_1.5fr_1.2fr_1.2fr] lg:grid-rows-3">
              {goals.map(([label, position, style, color], i) => (
                <li
                  key={label}
                  className={`flex min-h-28 items-center justify-center gap-4 rounded-3xl p-5 shadow-sm transition motion-safe:hover:-translate-y-1 hover:shadow-lg ${color} ${position} ${
                    style === "tall" ? "lg:flex-col" : ""
                  }`}
                >
                  <span className="text-5xl font-extrabold">{i + 1}</span>
                  <span
                    aria-hidden
                    className={`h-px w-8 shrink-0 bg-current opacity-60 ${
                      style === "tall" ? "lg:h-12 lg:w-px" : ""
                    }`}
                  />
                  <p className="max-w-[11rem] text-center text-lg font-bold leading-snug">{label}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
    </div>
  );
}