import Image from "next/image";
import type { ReactNode } from "react";
import { formatNumber, getDownloads } from "@/lib/downloads";
import { profile } from "@/lib/profile";
import { SectionNav } from "./section-nav";

const sections = [
  { id: "overview", label: "Overview" },
  { id: "work", label: "Selected work" },
  { id: "ai", label: "Working with AI" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

// One line color per project, in the order of profile.work.
const lines = ["#1F5EFF", "#E03131", "#F2A900", "#12996B", "#7B3FE4"];

const h2 = "text-3xl leading-tight font-bold tracking-tight";
const panel = "overflow-hidden rounded-lg border border-line";
const row = "border-b border-line px-4.5 py-3 last:border-b-0";
const mono = "font-mono text-[17px] font-medium";

const facts: [string, ReactNode][] = [
  ["Role", profile.title],
  ["Experience", `${profile.years} years building production software, since ${profile.since}`],
  ["Core stack", profile.coreStack],
  ["AI work", profile.aiWork],
  ["Based in", `${profile.location} (${profile.timezone})`],
  ["Open to", `${profile.roles}, remote or hybrid`],
  [
    "Contact",
    <a key="email" href={`mailto:${profile.email}`} className="break-all underline">
      {profile.email}
    </a>,
  ],
];

function Identity({ className }: { className: string }) {
  return (
    <div className={className}>
      <Image
        src={profile.photo}
        alt={`Portrait of ${profile.name}`}
        width={76}
        height={76}
        priority
        className="size-19 rounded-full object-cover"
      />
      <div>
        <p className="text-[27px] leading-[1.15] font-bold tracking-tight text-balance">{profile.name}</p>
        <p className="mt-1 opacity-80">{profile.title}</p>
      </div>
    </div>
  );
}

/** The path a request takes, drawn as stations on a transit line. */
function Route({ stops, color }: { stops: readonly string[]; color: string }) {
  return (
    <ol aria-label="How a request moves through it" className="flex flex-[0_1_250px] flex-col">
      {stops.map((stop, i) => {
        const last = i === stops.length - 1;
        return (
          <li key={stop} className="flex gap-3.5">
            <span aria-hidden="true" className="flex w-5 shrink-0 flex-col items-center">
              <span
                className="size-5 rounded-full border-[5px]"
                style={{ borderColor: color, background: last ? color : "#fff" }}
              />
              {!last && <span className="w-[5px] flex-1" style={{ background: color }} />}
            </span>
            <span className={`text-[15px] leading-5 font-semibold ${last ? "" : "pb-5"}`}>{stop}</span>
          </li>
        );
      })}
    </ol>
  );
}

export default async function Home() {
  const downloads = await getDownloads();
  const total = Object.values(downloads).reduce((sum, n) => sum + n, 0);

  return (
    <div className="lg:flex">
      {/* A bar across the top on small screens, a side panel from lg up. Both stay on screen. */}
      <header className="sticky top-0 z-10 flex items-center gap-2 bg-rail px-3 py-2 text-white lg:h-dvh lg:w-72 lg:shrink-0 lg:flex-col lg:items-stretch lg:gap-6.5 lg:overflow-y-auto lg:px-8 lg:py-10">
        <Identity className="hidden flex-col gap-6.5 lg:flex" />
        <SectionNav sections={sections} />
        <div className="flex shrink-0 flex-col gap-2.5">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-md bg-white px-3.5 py-2 text-center text-sm font-semibold text-ink lg:px-4 lg:py-3 lg:text-base"
          >
            Email me
          </a>
          <p className="hidden text-sm text-white/80 lg:block">{profile.availability}</p>
        </div>
        <div className="hidden gap-5 text-[15px] lg:flex">
          <a href={profile.github} className="underline">
            GitHub
          </a>
          <a href={profile.linkedin} className="underline">
            LinkedIn
          </a>
        </div>
      </header>

      <main className="min-w-0 flex-1 px-5 py-9 sm:p-10 lg:p-18">
        <div className="mx-auto flex max-w-[900px] flex-col gap-15">
          <section id="overview" className="flex flex-col gap-5.5">
            <Identity className="flex items-center gap-4 lg:hidden" />
            <h1 className="text-[clamp(32px,4.2vw,54px)] leading-[1.06] font-bold tracking-tight">
              {/* Each sentence wraps as a unit, so a line never ends on the first word of the next one. */}
              {profile.statement.split(/(?<=\.) /).map((sentence) => (
                <span key={sentence} className="mr-[0.25em] inline-block text-balance">
                  {sentence}
                </span>
              ))}
            </h1>
            <p className="max-w-[36em] text-[19px] leading-[1.55] text-pretty text-soft">{profile.intro}</p>
            <dl className={panel}>
              {facts.map(([label, value]) => (
                <div key={label} className={`${row} sm:flex sm:gap-6`}>
                  <dt className="shrink-0 text-sm font-semibold text-muted sm:w-32 sm:pt-0.5">{label}</dt>
                  <dd className="min-w-0">{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="work">
            <h2 className={h2}>Selected work</h2>
            <nav aria-label="Projects" className="mt-3 mb-4 flex flex-wrap gap-x-5.5 text-[15px] font-medium">
              {profile.work.map((w, i) => (
                <a key={w.slug} href={`#${w.slug}`} className="flex items-center gap-2 py-2 hover:underline">
                  <span aria-hidden="true" className="h-1.5 w-6.5 rounded-full" style={{ background: lines[i] }} />
                  {w.short}
                </a>
              ))}
            </nav>
            {profile.work.map((w, i) => (
              <article
                key={w.slug}
                id={w.slug}
                className="flex flex-wrap gap-x-14 gap-y-5 border-t border-line py-7 last:pb-0"
              >
                <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-2.5">
                  <h3 className="text-xl leading-snug font-semibold text-balance">{w.name}</h3>
                  <ul className="flex flex-wrap gap-1.5 text-[13px] font-medium">
                    {w.stack.map((tool) => (
                      <li key={tool} className="rounded bg-tint px-2 py-0.5">
                        {tool}
                      </li>
                    ))}
                  </ul>
                  <p className="text-pretty text-soft">{w.summary}</p>
                  {w.result && <p className="font-semibold">{w.result}</p>}
                </div>
                <Route stops={w.flow} color={lines[i]} />
              </article>
            ))}
          </section>

          <section id="ai" className="flex flex-col gap-4">
            <h2 className={h2}>Working with AI</h2>
            <p className="text-pretty text-soft">{profile.aiIntro}</p>
            <div className={panel}>
              <table className="w-full border-collapse text-left">
                <thead className="bg-tint/60 text-sm">
                  <tr>
                    <th scope="col" className="w-1/2 border-b border-line px-4.5 py-2.5 font-semibold">
                      AI handles
                    </th>
                    <th scope="col" className="w-1/2 border-b border-line px-4.5 py-2.5 font-semibold">
                      I focus on
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {profile.aiSplit.map((split) => (
                    <tr key={split.ai} className="border-b border-line last:border-b-0">
                      <td className="px-4.5 py-3 align-top text-muted">{split.ai}</td>
                      <td className="px-4.5 py-3 align-top font-medium">{split.me}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="skills" className="flex flex-col gap-4">
            <h2 className={h2}>Skills</h2>
            <dl className={panel}>
              {profile.skills.map((skill) => (
                <div key={skill.area} className={`${row} sm:flex sm:gap-6`}>
                  <dt className="shrink-0 font-semibold sm:w-52">{skill.area}</dt>
                  <dd className="min-w-0 text-soft">{skill.tools.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="experience" className="flex flex-col gap-4">
            <h2 className={h2}>Experience</h2>
            <div className={panel}>
              {profile.experience.map((job) => (
                <article key={job.period} className={`${row} md:flex md:gap-6`}>
                  <p className="shrink-0 text-muted tabular-nums md:w-32">{job.period}</p>
                  <div className="shrink-0 md:w-56">
                    <h3 className="font-semibold">{job.role}</h3>
                    <p className="text-sm text-muted">{job.org}</p>
                  </div>
                  <p className="min-w-0 text-soft">{job.text}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="projects">
            <h2 className={h2}>Open source and personal projects</h2>
            <p className="mt-2 mb-5 text-pretty text-soft">
              {profile.packages.length} packages on npm with {formatNumber(total)} downloads last month, and{" "}
              {profile.projects.length} other projects.
            </p>
            {profile.packages.map((p) => (
              <article key={p.name} className="flex flex-col gap-2 border-t border-line py-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                  <h3 className={mono}>
                    <a href={p.url} className="text-rail underline">
                      {p.name}
                    </a>
                  </h3>
                  <p className="text-sm text-muted tabular-nums">
                    {formatNumber(downloads[p.name])} downloads last month
                  </p>
                </div>
                <p className="text-pretty text-soft">
                  {p.text} {p.proof}
                </p>
                <pre className="mt-1 overflow-x-auto rounded-md bg-ink px-4 py-3 font-mono text-sm text-[#E7EBF3]">
                  <code>npm install {p.name}</code>
                </pre>
              </article>
            ))}
            {profile.projects.map((p) => (
              <article key={p.name} className="flex flex-col gap-2 border-t border-line py-5 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                  <h3 className={mono}>
                    <a href={p.url} className="text-rail underline">
                      {p.name}
                    </a>
                  </h3>
                  <p className="text-sm text-muted">{p.kind}</p>
                </div>
                <p className="text-pretty text-soft">{p.text}</p>
              </article>
            ))}
          </section>

          <section id="contact" className="flex flex-col gap-4">
            <h2 className={h2}>Contact</h2>
            <p className="text-pretty text-soft">{profile.openTo} The fastest way to reach me is email.</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
              <a
                href={`mailto:${profile.email}`}
                className="rounded-md bg-rail px-5 py-3 text-center font-semibold break-all text-white"
              >
                Email {profile.email}
              </a>
              <a href={profile.github} className="py-2.5 underline">
                GitHub
              </a>
              <a href={profile.linkedin} className="py-2.5 underline">
                LinkedIn
              </a>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
