"use client";

import { useEffect, useRef, useState } from "react";

type Section = { id: string; label: string };

/** Jump links that stay on screen and mark the section being read. */
export function SectionNav({ sections }: { sections: readonly Section[] }) {
  const [active, setActive] = useState(sections[0].id);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const update = () => {
      const page = document.documentElement;
      const atBottom = window.innerHeight + window.scrollY >= page.scrollHeight - 2;
      let current = sections[0].id;
      for (const s of sections) {
        const top = document.getElementById(s.id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= 140) current = s.id;
      }
      // The last section is too short to reach the top of the screen.
      setActive(atBottom ? sections[sections.length - 1].id : current);
    };
    const first = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(first);
      window.removeEventListener("scroll", update);
    };
  }, [sections]);

  // On small screens the links scroll sideways: keep the current one in view.
  // Not scrollIntoView, which would also move the page because of scroll-padding.
  useEffect(() => {
    const link = nav.current?.querySelector<HTMLElement>("[aria-current]");
    if (link) nav.current?.scrollTo({ left: link.offsetLeft - 12 });
  }, [active]);

  return (
    <nav
      ref={nav}
      aria-label="Sections"
      className="relative flex min-w-0 flex-1 gap-0.5 overflow-x-auto text-[15.5px] font-medium [scrollbar-width:none] lg:flex-none lg:flex-col lg:overflow-visible"
    >
      {sections.map((s) => {
        const current = s.id === active;
        return (
          <a
            key={s.id}
            href={`#${s.id}`}
            aria-current={current ? "location" : undefined}
            className={`shrink-0 rounded-md px-3 py-2 whitespace-nowrap lg:py-2.5 ${
              current ? "bg-white/15 text-white" : "text-white/85 hover:text-white"
            }`}
          >
            {s.label}
          </a>
        );
      })}
    </nav>
  );
}
