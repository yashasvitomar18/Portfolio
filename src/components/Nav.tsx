"use client";
import { useEffect, useState } from "react";
import { sections } from "@/content/site";

export default function Nav() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("section[id]").forEach((s) => io.observe(s));
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => { io.disconnect(); removeEventListener("keydown", esc); };
  }, []);
  return (
    <header className="fixed inset-x-0 top-3 z-50 mx-auto w-fit max-w-[calc(100%-1.5rem)]">
      <nav aria-label="Main" className="rounded-2xl border border-white/10 bg-night/70 px-3 py-2 backdrop-blur-xl">
        <button className="min-h-11 px-4 lg:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? "Close menu" : "Menu"}
        </button>
        <ul id="menu" className={`${open ? "grid min-w-56" : "hidden"} lg:flex`}>
          {sections.map((s) => {
            const id = s.toLowerCase(), on = active === id;
            return (
              <li key={id}>
                <a href={`#${id}`} onClick={() => setOpen(false)} aria-current={on ? "location" : undefined}
                  className={`block rounded-lg px-3 py-2 text-sm transition-colors ${on ? "bg-white/10 text-ink" : "text-muted hover:text-ink"}`}>{s}</a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
