import { Archivo } from "next/font/google";
import NavBar from "../Components/NavBar/page";
import ProjectsFolderFloat from "../../components/ProjectsFolderFloat";

// Wide grotesque, close to the lettering in the reference
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"] });

const projects = [
  {
    name: "Barangay IT Robot (BITBO)",
    shortName: "BITBO",
    role: "Quality Assurance Analyst",
    points: ["Developed and ran test cases based on requirements and user workflows", "Did functional, regression and usability testing across browsers and devices", "Tracked defects and verified fixes with developers and stakeholders"],
    image: "",
    link: "",
    summary: "Quality assurance to improve BITBO AI’s stability and user experience.",
    tags: "Test Plan, Test cases, Test Report, Regression testing, UAT",
  },
  {
    name: "PUP Smart Track (PUP Inventory)",
    shortName: "Smart Track",
    role: "Quality Assurance Analyst",
    points: ["Designed and ran manual and functional test cases", "Did regression and user acceptance testing across devices and browsers", "Documented and reproduced defects and helped developers resolve them"],
    image: "",
    link: "",
    summary: "Testing for a digital governance platform.",
    tags: "Test Plan, Test cases, Test Report, Manual testing, Regression testing, UAT",
  },
  {
    name: "Yo’Etz (AI Interview System)",
    shortName: "Yo’Etz",
    role: "Quality Assurance Analyst",
    points: ["Developed comprehensive test plans", "Manually tested system functions and workflows", "Documented test results and defects for resolution"],
    image: "",
    link: "",
    summary: "Quality assurance for an AI interview system.",
    tags: "Test Plan, Test cases, Test Report, UAT, Integration Testing",
  },
    {
    name: "PDFy",
    shortName: "PDFy",
    role: "Developer",
    points: ["Learning modules on why sleep matters and how to sleep well", "Sleep tracking to help users monitor their rest", "Music features to help users relax before bed"],
    image: "",
    link: "",
    summary: "A mobile sleep tracker that helps users understand the importance of sleep and build better sleep habits.",
    tags: "Mobile app, Developer",
  },
  {
    name: "Faith Hope Love Website Enhancement",
    shortName: "FHL Website",
    role: "Project Manager / Quality Assurance",
    points: ["Planned the website enhancements", "Tested the updated features through QA", "Logged defects and verified fixes"],
    image: "",
    link: "",
    summary: "Planning and quality assurance for enhancements to the Faith Hope Love website.",
    tags: "Project planning, Jira, Test Plan, Test Cases, Test Report, Website, Figma",
  },
  {
    name: "GFMIC Learning Management System with Mentorship and Peer Matching",
    shortName: "GFMIC LMS",
    role: "Project Manager / Business Analyst",
    points: ["Gathered requirements and defined workflows", "Managed schedules, scope and team communication", "Wrote user stories and supported UAT"],
    image: "",
    link: "",
    summary: "A learning management system with mentorship and peer matching.",
    tags: "Project Management, Requirements, Jira, BRD, User stories, UAT",
  },
  {
    name: "PUP Smart Track",
    shortName: "Smart Track",
    role: "Quality Assurance",
    points: ["Wrote and ran detailed test cases", "Documented and tracked bugs", "Validated fixes with developers"],
    image: "",
    link: "",
    summary: "Testing to keep the system working reliably.",
    tags: "Test Plan, Test cases, Test Report, UAT, Bug tracking",
  },
  {
    name: "BITBO Portal and Content Management System",
    shortName: "BITBO Portal",
    role: "Frontend Developer",
    points: ["Added interactive features and refined visuals", "Designed layouts for easier navigation and reading", "Worked with the team to improve speed and reliability"],
    image: "",
    link: "",
    summary: "Turned Figma prototypes into responsive, production-ready pages.",
    tags: "Figma, Responsive design, Frontend",
  },
  {
    name: "Hotel Management System",
    shortName: "Hotel Management",
    role: "Project Manager",
    points: ["Managed development from requirements to implementation", "Assigned tasks, monitored progress and tracked milestones", "Reviewed features and workflows against requirements"],
    image: "",
    link: "",
    summary: "A hotel management system, led from planning through implementation.",
    tags: "Project management, Requirements, Testing",
  },
  {
    name: "Apartment Management System",
    shortName: "Apartment Management",
    role: "Project Manager / Business Analyst",
    points: ["Led planning and requirements analysis", "Organized tasks and tracked the team’s progress", "Reviewed workflows and monitored quality"],
    image: "",
    link: "",
    summary: "An apartment management system built around user and operational needs.",
    tags: "Project management, Business analysis, Deployment",
  },
];

export default function Projects() {
  return (
    <div className={`${archivo.className} min-h-screen bg-[#121212] text-[#d8d2d0]`}>
      <main className="min-h-screen w-full">
        {/* Sticky navbar */}
        <div className="sticky top-0 z-50 bg-[#121212]">
          <NavBar />
        </div>

        <div className="px-6 py-10 sm:px-12">
          <h1 className="text-[clamp(2.25rem,11vw,10rem)] font-extrabold uppercase leading-[0.85] tracking-tight [font-stretch:125%]">
            Projects
          </h1>

          <p className="mt-6 max-w-xl text-lg uppercase">
            / Work I’ve built, managed and tested
          </p>

          <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(320px,380px)_1fr]">
            <div className="lg:sticky lg:top-24">
              <ProjectsFolderFloat names={projects.map((p) => p.shortName)} />
            </div>

            <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
              {projects.map((project, index) => (
                <li key={project.name} id={`project-${index}`} className="group flex scroll-mt-24 flex-col">
                  {/* back of the folder, with its tab */}
                  <div className="ml-auto mr-6 h-4 w-24 rounded-t-xl bg-[#3a3837]" />
                  <article className="flex flex-1 flex-col rounded-2xl bg-[#3a3837] pt-3 shadow-md transition-shadow duration-300 group-hover:shadow-xl">
                    {/* the paper inside */}
                    <div className="mx-3 flex flex-1 flex-col rounded-t-lg bg-[#d8d2d0] p-4 pb-8 text-[#121212] transition-transform duration-300 group-hover:-translate-y-2 motion-reduce:transform-none">
                      {project.image && (
                        <img src={project.image} alt={`${project.name} screenshot`} className="mb-3 h-32 w-full rounded-md object-cover grayscale" />
                      )}
                      <p className="text-sm font-medium leading-relaxed">{project.summary}</p>
                      {project.points.length > 0 && (
                        <ul className="mt-3 divide-y divide-[#121212]/15 border-t border-[#121212]/15 text-sm text-[#2e2c2b]">
                          {project.points.map((point) => (
                            <li key={point} className="py-2">{point}</li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {/* front flap */}
                    <div className="relative -mt-4 flex min-h-44 flex-col rounded-2xl border-t border-[#d8d2d0]/25 bg-[#1f1e1e] p-5 shadow-[0_-6px_12px_rgba(0,0,0,0.35)]">
                      <h2 className="text-xl font-extrabold uppercase leading-none [font-stretch:115%]">{project.shortName}</h2>
                      {project.name !== project.shortName && (
                        <p className="mt-2 text-xs leading-snug text-[#d8d2d0]/70">{project.name}</p>
                      )}
                      <p className="mt-2 text-sm font-semibold uppercase">/ {project.role}</p>

                      <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                        {project.tags.split(", ").map((tag) => (
                          <span key={tag} className="rounded-full border border-[#d8d2d0]/40 px-2.5 py-0.5 text-xs">{tag}</span>
                        ))}
                      </div>

                      {project.link && (
                        <a href={project.link} target="_blank" rel="noreferrer" className="mt-3 self-start text-sm font-semibold underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d8d2d0]">
                          View project
                        </a>
                      )}
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}