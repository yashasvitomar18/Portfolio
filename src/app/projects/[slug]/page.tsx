import fs from "fs";
import { site } from "@/content/site";
import { education } from "@/content/education";
import * as P from "@/content/profile";
import Skills from "@/components/Skills";
import Gallery from "@/components/Gallery";
import { posts } from "@/content/journal";
import { Contact, Journal } from "@/components/Interactive";

const S = ({ id, title, children }: { id: string; title: string; children: React.ReactNode }) => (
  <section id={id} className="flex min-h-svh flex-col justify-center px-6 py-24 md:px-16">
    <div className="scene">
      <h2 className="metal text-5xl font-semibold md:text-7xl">
        {title.split(" ").slice(0, -1).join(" ")} <em>{title.split(" ").slice(-1)}</em>
      </h2>
      {children}
    </div>
  </section>
);

const List = ({ items }: { items: string[] }) => (
  <ul className="mt-6 max-w-3xl">
    {items.map((i) => (
      <li key={i} className="glass mb-3 border-l-4 border-l-titanium px-6 py-4 text-ink">
        {i}
      </li>
    ))}
  </ul>
);

const btn = "mag rounded-full border border-white/25 bg-white/5 px-6 py-3 backdrop-blur";

export default async function Home() {
  const photo = ["me.jpg", "me.jpeg", "me.png"].find((f) => fs.existsSync(`public/${f}`));

  return (
    <>
      <section id="home" className="rise flex min-h-svh flex-col justify-center px-6 md:px-16">
        {photo && (
          <img
            src={`/${photo}`}
            alt={site.name}
            width={160}
            height={160}
            className="glass mb-6 h-32 w-32 rounded-full! object-cover p-1.5 md:h-40 md:w-40"
          />
        )}

        <h1 className="name metal" aria-label={site.name}>
          <span aria-hidden className="first">{site.name.split(" ")[0]}</span>
          <span aria-hidden className="last">{site.name.split(" ")[1]}</span>
        </h1>

        <p className="label mt-8 text-titanium">{site.title}</p>
        <p className="mt-3 font-accent text-3xl italic text-ink">{site.tagline}</p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a href="#projects" className="mag rounded-full bg-ink px-6 py-3 text-night">
            Explore my work
          </a>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className={btn}>
            View Resume
          </a>
          <a href="/resume.pdf" download="YashasviTomar_Resume.pdf" className={btn}>
            Download Resume
          </a>
        </div>

        <p className="mt-8 text-sm text-muted">{site.availability}. Scroll to explore.</p>
      </section>

      <S id="about" title="About">
        <p className="glass mt-8 max-w-3xl p-8 text-2xl">
          {site.about} I care about research-minded thinking, careful data analysis and turning
          ideas into working applications, and I keep learning as I build.
        </p>
      </S>

      <S id="education" title="Education">
        <List items={education.map((e) => `${e.year}: ${e.school}. ${e.detail}, ${e.score}`)} />
      </S>

      <S id="skills" title="Technical skills">
        <Skills />
      </S>

      <S id="projects" title="Projects">
        <Gallery />
      </S>

      <S id="research" title="Research">
        <div className="glass mt-8 max-w-4xl p-8 md:p-12">
          <h3 className="text-2xl md:text-4xl">{P.research.title}</h3>
          <p className="mt-6 text-titanium">{P.research.meta}</p>
          <p className="mt-3 text-muted">
            Abstract and methodology will be added from the manuscript.
          </p>
        </div>
      </S>

      <S id="experience" title="Experience">
        <List items={P.experience} />
        <h3 className="mt-12 text-2xl">Leadership</h3>
        <List items={P.leadership} />
        <h3 className="mt-12 text-2xl">Achievements</h3>
        <List items={P.achievements} />
        <h3 className="mt-12 text-2xl">Certifications</h3>
        <List items={P.certifications} />
      </S>

      <S id="journal" title="Journal">
        <Journal items={posts().map(({ body, ...p }) => p)} />
      </S>

      <S id="contact" title="Let’s build something intelligent.">
        <p className="mt-6 max-w-2xl text-muted">
          I’m always open to meaningful conversations, research collaborations and opportunities
          to build impactful technology.
        </p>

        <p className="mt-4 flex flex-wrap gap-5 underline">
          <a href={`mailto:${P.email}`}>{P.email}</a>
          <a href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://linkedin.com/in/yashasvitomar" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href="https://leetcode.com/u/yashasvitomar18" target="_blank" rel="noopener noreferrer">
            LeetCode
          </a>
        </p>

        <div className="glass mt-8 max-w-2xl px-6 pb-6">
          <Contact />
        </div>
      </S>
    </>
  );
}