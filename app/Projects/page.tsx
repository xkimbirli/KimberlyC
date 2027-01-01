import { Instrument_Sans, Michroma, JetBrains_Mono } from "next/font/google";
import NavBar from "../Components/NavBar/page";
import ProjectsFolderFloat from "../../components/ProjectsFolderFloat";

// Same fonts as the About page: body, wide headings and small labels
const body = Instrument_Sans({ subsets: ["latin"] });
const display = Michroma({ subsets: ["latin"], weight: "400" });
const mono = JetBrains_Mono({ subsets: ["latin"] });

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
    points: ["Developed core system features for an AI-powered application that extracts key information and generates concise notes from uploaded PDF documents.", "Implemented natural language processing (NLP) functionalities to support automated summarization and question-based content retrieval.", "Integrated document upload and processing modules to enable efficient extraction of relevant text and key points.", "Tested and optimized system performance to ensure accurate summarization and reliable user interaction."],
    image: "",
    link: "",
    summary: "An AI-powered application that turns uploaded PDF documents into concise notes.",
    tags: "AI, NLP, Summarization, PDF processing",
  },
  {
    name: "Faith Hope Love Website Enhancement",
    shortName: "FHL Website",
    role: "Project Manager / Quality Assurance",
    points: ["Managed planning and execution of website enhancements to improve functionality, usability, and performance.", "Collaborated with developers and stakeholders to identify enhancement requirements and improvement areas.", "Developed and executed test cases, documented defects, and verified fixes to maintain system quality.", "Monitored project progress and coordinated team communication to ensure timely delivery of enhancements."],
    image: "",
    link: "",
    summary: "Planning and quality assurance for enhancements to the Faith Hope Love website.",
    tags: "Project planning, Jira, Test Plan, Test Cases, Test Report, Website, Figma",
  },
  {
    name: "GFMIC Learning Management System Integrated with Mentorship and Peer Matching System",
    shortName: "GFMIC LMS",
    role: "Project Manager / Business Analyst",
    points: ["Led project planning and coordination to ensure timely completion of milestones and alignment with project goals.", "Gathered and analyzed business requirements through stakeholder consultations to define system features and workflows.", "Developed project schedules, monitored progress, and ensured adherence to timelines and project scope.", "Coordinated communication among stakeholders, developers, and testers to support accurate implementation of requirements.", "Prepared and maintained key documentation, including business requirements, user stories, and process workflows.", "Supported requirement validation and user acceptance testing (UAT) to confirm system functionality and business alignment."],
    image: "",
    link: "",
    summary: "A learning management system with mentorship and peer matching.",
    tags: "Project Management, Requirements, Jira, BRD, User stories, UAT",
  },
  {
    name: "PUP Smart Track",
    shortName: "Smart Track",
    role: "Quality Assurance",
    points: ["Developed and executed detailed test cases to ensure system functionality and reliability.", "Identified, documented, and tracked bugs to improve overall system quality.", "Collaborated with the development team to validate fixes and enhancements."],
    image: "",
    link: "",
    summary: "Testing to keep the system working reliably.",
    tags: "Test Plan, Test cases, Test Report, UAT, Bug tracking",
  },
  {
    name: "BITBO Portal",
    shortName: "BITBO Portal",
    role: "Frontend Developer",
    points: ["Converted Figma prototypes into fully responsive, production-ready designs, integrating interactive features and refined visuals optimized for multiple device types.", "Developed user-friendly layouts and component pages that enhanced navigation flow and improved the clarity and readability of presented data.", "Worked closely with team members to iteratively enhance system performance, leading to improved speed, reliability, and overall user experience."],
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
    <div className={`${body.className} min-h-screen bg-[#121212] text-[#d8d2d0]`}>
      <main className="min-h-screen w-full">
        {/* Sticky navbar */}
        <div className="sticky top-0 z-50 bg-[#121212]">
          <NavBar />
        </div>

        <div className="px-6 py-10 sm:px-12">
          <h1 className={`${display.className} text-[clamp(1.75rem,9vw,8rem)] uppercase leading-tight`}>
            Projects
          </h1>

          <p className={`${mono.className} mt-6 max-w-xl text-sm uppercase tracking-[0.2em]`}>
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
                      <h2 className={`${display.className} break-words text-base uppercase leading-snug`}>{project.shortName}</h2>
                      {project.name !== project.shortName && (
                        <p className="mt-2 text-xs leading-snug text-[#d8d2d0]/70">{project.name}</p>
                      )}
                      <p className={`${mono.className} mt-2 text-xs uppercase tracking-[0.15em]`}>/ {project.role}</p>

                      <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                        {project.tags.split(", ").map((tag) => (
                          <span key={tag} className={`${mono.className} rounded-full border border-[#d8d2d0]/40 px-2.5 py-0.5 text-[0.7rem]`}>{tag}</span>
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