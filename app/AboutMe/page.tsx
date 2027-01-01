import { Instrument_Sans, Michroma, JetBrains_Mono } from "next/font/google";
import NavBar from "../Components/NavBar/page";
import Collapsible from "../Components/Collapsible";

// Body, thin wide headings, and small labels
const body = Instrument_Sans({ subsets: ["latin"] });
const display = Michroma({ subsets: ["latin"], weight: "400" });
const mono = JetBrains_Mono({ subsets: ["latin"] });
const wide = `${display.className} uppercase`;
const label = `${mono.className} text-xs uppercase tracking-[0.2em]`;

// Logos come from the Devicon library. Tools without one show a white square.
const ICONS: Record<string, string> = {
  Playwright: "playwright",
  Postman: "postman",
  Jira: "jira",
  Figma: "figma",
  Canva: "canva",
  Photoshop: "photoshop",
  "VS Code": "vscode",
  GitHub: "github",
  Claude: "claude",
  "Claude Code": "claude",
  Antigravity: "antigravity",
  Git: "git",
  Vercel: "vercel",
  "Android Studio": "androidstudio",
  Flutter: "flutter",
  React: "react",
  "Next.js": "nextjs",
  HTML5: "html5",
  CSS: "css3",
  Bootstrap: "bootstrap",
  Vite: "vitejs",
  COBOL: "cobol",
  Firebase: "firebase",
  "Node.js": "nodejs",
  SQLite: "sqlite",
  MySQL: "mysql",
  Python: "python",
  "C#": "csharp",
  C: "c",
  "ASP.NET": "dotnetcore",
};
const iconUrl = (name: string) =>
  `https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons/${name}/${name}-original.svg`;

// Put your two photos in the /public folder, then match these names.
const HERO_PHOTO = "/White.png";
const PROFILE_PHOTO = "/niki.png";

// Software Testing Life Cycle (STLC), in simple words
const steps = [
  ["Requirement Analysis", "I review feature requirements, identify testable conditions and clarify ambiguities with stakeholders."],
  ["Test Planning", "I define the test scope, strategy, priorities and estimated effort."],
  ["Test Case Development", "I design test cases with clear steps, test data and expected results."],
  ["Test Environment Setup", "I verify that the environment, user accounts and test data are ready for execution."],
  ["Test Execution", "I run test cases, document defects with clear reproduction steps, then retest fixes and check for regressions."],
  ["Test Cycle Closure", "I summarize test results, report outstanding issues and record lessons learned."],
];

const capabilities = [
  ["Core", ["Manual testing", "Functional and non-functional testing", "Regression and sanity testing", "Exploratory testing", "User acceptance testing (UAT)", "Unit testing", "Test automation"]],
  ["Practices", ["Test case design", "Defect reporting", "Retesting", "Agile teamwork", "Business analysis", "Project management"]],
  // Edit these so they describe you
  ["Working Style", ["Clear communication", "Attention to detail", "Team player", "Always learning"]],
] as const;

// Check these lists and edit them. Items in [brackets] are placeholders.
const toolchain = [
  ["Design", ["Figma", "Canva", "CapCut", "Photoshop"]],
  ["AI Tools", ["Claude", "Claude Code", "Gemini", "Antigravity"]],
  ["DevOps Tools", ["VS Code", "Git", "GitHub", "Vercel", "Android Studio", "Flutter"]],
  ["Tools & Platforms", ["Playwright", "Mabl", "Postman", "Jira", "Excel", "Google Sheets", "ClickUp", "FlutterFlow"]],
  ["Development", ["React", "Next.js", "HTML5", "CSS", "Bootstrap", "Vite", "Node.js", "Python", "C", "C#", "ASP.NET", "COBOL", "Firebase", "SQLite", "MySQL"]],
] as const;

// [year graduated, level, school, highlights]. Leave highlights as [] if there are none.
const education = [
  ["Graduated 2016", "Elementary", "Polangui South Central School", []],
  ["Graduated 2020", "Junior High School", "Guardian Angel Academy", []],
  ["Graduated 2022", "Senior High School", "Guardian Angel Academy", ["General Academic Strand (GAS)"]],
  ["Graduated October 2026", "College", "Polytechnic University of the Philippines – Quezon City", ["Information Technology graduate", "OJT at Software Research Group (SRG): Internal Lead and QA team member"]],
] as const;

// [date, title, description, photo path]. Leave the photo as "" if you have none.
const events = [
  ["October 2025 – October 2026", "Software Research Group (SRG)", "Served as Internal Lead and Quality Assurance Tester.", "1.PNG"],
  ["May 2026", "Sheet Savvy: Excel and Google Sheets for Data Mastery", "Served as a resource speaker on using Excel and Google Sheets to work with data.", "2.png"],
  ["September 2026", "White Cloak Launchpad Program", "Took part in the Product Analyst Challenge.", "3.png"],
  ["October 2026", "SRG 12th Gen Turnover", "Joined the turnover ceremony of SRG’s 12th generation.", "4.png"],
  ["October 2026", "Graduation", "Graduated in Information Technology from the Polytechnic University of the Philippines – Quezon City.", "5.png"],
];

const goals = [
  "Deliver quality products.",
  "Prevent and find problems early.",
  "Improve the user experience.",
  "Communicate clearly.",
  "Work well as a team.",
  "Improve the process.",
  "Keep learning.",
];

const pad = (n: number) => String(n).padStart(2, "0");

function Heading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <header className="mb-14">
      <div className="flex items-center gap-5">
        <span aria-hidden className="h-2 w-2 bg-[#ffffff]" />
        <span className={`${label} text-[#8f897f]`}>{eyebrow}</span>
        <span aria-hidden className="h-px flex-1 bg-[#ebe4d8]/15" />
      </div>
      <h2 className={`${wide} mt-8 break-words text-3xl leading-tight sm:text-6xl`}>{title}</h2>
    </header>
  );
}

const section = "mx-auto max-w-7xl px-6 py-20 sm:px-12";
const line = "border-[#ebe4d8]/15";
const accent = "text-[#ffffff]"; // white accent
const card = `rounded-2xl border bg-[#1a1a17] transition duration-300 hover:border-[#ffffff]/60 ${line}`;

export default function AboutMe() {
  return (
    <div className={`${body.className} min-h-screen bg-[#131311] text-[#ebe4d8]`}>
      <main className="min-h-screen w-full overflow-clip">
        {/* Sticky navbar */}
        <div className="sticky top-0 z-50 bg-[#131311]">
          <NavBar />
        </div>

        {/* Hero */}
        <section className="relative isolate overflow-hidden bg-gradient-to-r from-[#3a3836] to-[#131311]">
          <img
            src={HERO_PHOTO}
            alt="Kimberly Nicole"
            className="absolute bottom-0 right-0 -z-10 h-full w-full object-cover object-top opacity-40 grayscale contrast-125 md:w-3/4 md:[mask-image:linear-gradient(to_right,transparent,black_35%)]"
          />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#131311] via-[#131311]/30 to-transparent" />

          <div className="mx-auto flex min-h-[40rem] max-w-7xl flex-col justify-between gap-12 px-6 py-10 sm:px-12">
            <h1 className={wide}>
              <span className="block text-2xl">Hi, I’m Kim</span>
              <span className="mt-3 block text-[11vw] leading-[1.05] lg:text-[7.5rem]">
                QA
                <br />
                Analyst
              </span>
            </h1>

            <div className={`grid max-w-3xl gap-6 border-t pt-8 text-sm leading-6 sm:grid-cols-2 ${line}`}>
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

        {/* About */}
        <section className={`${section} grid items-center gap-12 md:grid-cols-2`}>
          {/* Photo card with caption */}
          <figure className="group mx-auto w-full max-w-sm">
            <div className={`border bg-[#1c1b1a] p-2 ${line}`}>
              <img
                src={PROFILE_PHOTO}
                alt="Kimberly Nicole portrait"
                className="aspect-[4/5] w-full object-cover grayscale transition duration-500 group-hover:grayscale-0"
              />
              <figcaption className={`${label} flex items-center justify-between gap-3 px-2 pb-1 pt-3 text-[#8f897f]`}>
                <span>Kimberly Nicole</span>
                <span className="flex items-center gap-2">
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#ffffff]" />
                  QA × Design
                </span>
              </figcaption>
            </div>
          </figure>

          <div>
            <h2 className={`${wide} text-2xl leading-snug sm:text-3xl`}>I’m also a UI/UX & Graphic Designer</h2>
            <p className="mt-6 leading-7">
              Aside from working in QA, I also work as a UI/UX and system designer, and as a
              graphic designer for an online shop. I use Figma, Canva, and CapCut to create
              content, and I enjoy the creative side of this work.
            </p>
            <ul className="mt-8 flex flex-wrap gap-3">
              {["UI/UX", "System design", "Graphic design", "Content creation"].map((tag) => (
                <li key={tag} className={`${label} rounded-full border px-4 py-2 ${line}`}>{tag}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Capabilities: tap a column title to open or close it */}
        <section className={section}>
          <Heading eyebrow="Skills" title="Capabilities" />
          <div className="grid items-start gap-10 md:grid-cols-3">
            {capabilities.map(([title, items]) => (
              <Collapsible key={title} className={`group px-6 py-5 ${card}`}>
                <summary className={`flex cursor-pointer list-none items-center gap-3 border-b pb-5 [&::-webkit-details-marker]:hidden ${line}`}>
                  <h3 className={`${label} flex-1 font-bold`}>{title}</h3>
                  <span className={`${label} ${accent}`}>{pad(items.length)}</span>
                  <span aria-hidden className="w-4 text-center text-xl transition-transform group-open:rotate-45">+</span>
                </summary>
                <ul>
                  {items.map((item) => (
                    <li key={item} className={`border-b py-4 text-lg last:border-b-0 ${line}`}>{item}</li>
                  ))}
                </ul>
              </Collapsible>
            ))}
          </div>
        </section>

        {/* How I work */}
        <section id="process" className={`${section} scroll-mt-24`}>
          <Heading eyebrow="Software Testing Life Cycle" title="How I work" />
          <ol>
            {steps.map(([title, text], i) => (
              <li key={title} className={`grid gap-3 border-t py-9 transition-colors hover:bg-[#1a1a17] md:grid-cols-[10rem_1fr_1fr] md:gap-12 ${line}`}>
                <span className={`${label} ${accent} md:text-right`}>Phase {pad(i + 1)}</span>
                <h3 className="text-2xl sm:text-3xl">{title}</h3>
                <p className="leading-7 text-[#8f897f]">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Toolchain: tap a column title to open or close it */}
        <section className={section}>
          <Heading eyebrow="What I use" title="Toolchain" />
          <div className="grid items-start gap-10 md:grid-cols-2 xl:grid-cols-5 xl:gap-4">
            {toolchain.map(([title, items], i) => (
              <Collapsible
                key={title}
                className={`group px-6 py-5 xl:px-4 ${card} ${["", "xl:mt-8", "xl:mt-16", "xl:mt-24", "xl:mt-32"][i]}`}
              >
                <summary className={`flex cursor-pointer list-none items-center gap-3 border-b pb-5 [&::-webkit-details-marker]:hidden ${line}`}>
                  <h3 className={`${label} flex-1 font-bold`}>{title}</h3>
                  <span className={`${label} ${accent}`}>{pad(items.length)}</span>
                  <span aria-hidden className="w-4 text-center text-xl transition-transform group-open:rotate-45">+</span>
                </summary>
                <ul>
                  {items.map((tool) => (
                    <li key={tool} className={`flex items-center gap-4 border-b py-4 text-lg last:border-b-0 ${line}`}>
                      <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center">
                        {ICONS[tool] ? (
                          <img
                            src={iconUrl(ICONS[tool])}
                            alt=""
                            className={`h-8 w-8 ${["GitHub", "Vercel", "Next.js"].includes(tool) ? "invert" : ""}`}
                          />
                        ) : (
                          <span className="h-2 w-2 bg-[#ffffff]" />
                        )}
                      </span>
                      {tool}
                    </li>
                  ))}
                </ul>
              </Collapsible>
            ))}
          </div>
        </section>

        {/* Training record */}
        <section className={section}>
          <Heading eyebrow="Education" title="Record" />
          <ol>
            {education.map(([years, level, school, highlights]) => (
              <li key={level} className={`grid gap-4 border-t py-12 md:grid-cols-[18rem_1fr] md:gap-20 ${line}`}>
                <div className="md:text-right">
                  <p className={`${label} ${accent}`}>{years}</p>
                  <p className={`${label} mt-2 text-[#8f897f]`}>{level}</p>
                </div>
                <div>
                  <h3 className="text-2xl sm:text-4xl">{school}</h3>
                  {highlights.length > 0 && (
                    <ul className="mt-8 space-y-3 text-lg text-[#8f897f]">
                      {highlights.map((item) => (
                        <li key={item} className="flex gap-4">
                          <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[#ffffff]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Field log */}
        <section id="events" className={`${section} scroll-mt-24`}>
          <Heading eyebrow="Events" title="Events" />
          <ol>
            {events.map(([date, title, text, photo]) => (
              <li key={title} className={`grid gap-5 border-t py-10 transition-colors hover:bg-[#1a1a17] md:grid-cols-[10rem_1fr_18rem] md:gap-12 ${line}`}>
                <p className={`${label} ${accent} md:text-right`}>{date}</p>
                <div>
                  <h3 className="text-2xl sm:text-3xl">{title}</h3>
                  <p className="mt-4 leading-7 text-[#8f897f]">{text}</p>
                </div>
                {photo ? (
                  <img src={photo} alt={title} className="aspect-[4/3] w-full rounded-xl object-cover" />
                ) : (
                  <div className={`${label} flex aspect-[4/3] items-center justify-center rounded-xl border border-dashed text-[#8f897f] ${line}`}>Add photo</div>
                )}
              </li>
            ))}
          </ol>
        </section>

        {/* Goals */}
        <section className={section}>
          <Heading eyebrow="What I’m working toward next" title="My goals" />
          <ol className="grid gap-4 md:grid-cols-2">
            {goals.map((goal, i) => (
              <li key={goal} className={`flex items-baseline gap-6 p-8 last:md:col-span-2 ${card}`}>
                <span className={`${label} ${accent}`}>{pad(i + 1)}</span>
                <p className="text-2xl">{goal}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </div>
  );
}