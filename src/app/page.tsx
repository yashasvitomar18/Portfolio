import fs from "fs";
import { site } from "@/content/site";
import { education } from "@/content/education";
import * as P from "@/content/profile";
import { projects } from "@/content/projects";
import { posts } from "@/content/journal";
import { Contact, Journal } from "@/components/Interactive";

type Repo={id:number;name:string;html_url:string;language:string|null;description:string|null;stargazers_count:number;pushed_at:string};
async function repos():Promise<Repo[]>{try{const t=process.env.GITHUB_TOKEN;const r=await fetch("https://api.github.com/users/yashasvitomar18/repos?sort=pushed&per_page=6",{headers:t?{Authorization:`Bearer ${t}`}:{},next:{revalidate:3600}});return r.ok?await r.json():[]}catch{return[]}}
const S=({id,title,children}:{id:string;title:string;children:React.ReactNode})=><section id={id} className="border-t border-white/10 px-6 py-24 md:px-16"><h2 className="reveal text-4xl font-semibold tracking-tight md:text-6xl">{title}</h2>{children}</section>;
const List=({items}:{items:string[]})=><ul className="mt-6 max-w-3xl">{items.map(i=><li key={i} className="reveal border-b border-white/10 py-4 text-titanium">{i}</li>)}</ul>;
const btn="rounded-full border border-white/15 px-6 py-3";

export default async function Home(){
  const gh=await repos(),resume=fs.existsSync("public/resume.pdf");
  return <>
    <section id="home" className="rise flex min-h-svh flex-col justify-center px-6 md:px-16">
      <h1 className="metal text-6xl font-semibold tracking-tight md:text-8xl">{site.name}</h1>
      <p className="mt-6 text-xl text-titanium">{site.title}</p><p className="mt-2 text-muted">{site.tagline}</p>
      <div className="mt-10 flex flex-wrap gap-3"><a href="#projects" className="rounded-full bg-ink px-6 py-3 text-night">Explore my work</a>
        {resume?<><a href="/resume.pdf" className={btn}>View resume</a><a href="/resume.pdf" download className={btn}>Download resume</a></>:<button disabled className={btn+" text-muted"}>Resume coming soon</button>}</div>
      <p className="mt-8 text-sm text-muted">{site.availability}. Scroll to explore.</p>
    </section>
    <S id="about" title="About"><p className="reveal mt-6 max-w-2xl text-2xl text-titanium">{site.about} I care about research-minded thinking, careful data analysis and turning ideas into working applications, and I keep learning as I build.</p></S>
    <S id="education" title="Education"><List items={education.map(e=>`${e.year}: ${e.school}. ${e.detail}, ${e.score}`)}/></S>
    <S id="skills" title="Skills"><div className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-2">{Object.entries(P.skills).map(([k,v])=><div key={k} className="reveal border-t border-white/15 pt-4"><h3 className="text-xl">{k}</h3><p className="mt-2 text-muted">{v}</p></div>)}</div></S>
    <S id="projects" title="Projects"><div className="mt-8 grid gap-4 md:grid-cols-2">{projects.map(p=><article key={p.slug} className="tilt reveal border border-white/10 bg-surface p-7"><p className="text-sm text-muted">{p.category}</p><h3 className="metal mt-6 text-3xl font-semibold">{p.name}</h3><p className="mt-3 text-muted">{p.summary}</p><p className="mt-3 text-sm">{p.stack.join(", ")}</p><p className="mt-5 flex gap-5 underline"><a href={`/projects/${p.slug}`}>View case study</a><a href={p.url}>GitHub</a></p></article>)}</div>
      <h3 className="mt-16 text-2xl">Recently updated on GitHub</h3>{gh.length?<List items={gh.map(r=>`${r.name} (${r.language??"mixed"}, ${r.stargazers_count} stars, updated ${r.pushed_at.slice(0,10)}) ${r.description??""}`)}/>:<p className="mt-4 text-muted">GitHub data is unavailable right now. <a className="underline" href={site.github}>See my profile</a>.</p>}</S>
    <S id="research" title="Research"><h3 className="mt-8 max-w-3xl text-2xl">{P.research.title}</h3><p className="mt-3 text-titanium">{P.research.meta}</p><p className="mt-3 text-muted">Abstract and methodology will be added from the manuscript.</p></S>
    <S id="experience" title="Experience"><List items={P.experience}/><h3 className="mt-12 text-2xl">Leadership</h3><List items={P.leadership}/><h3 className="mt-12 text-2xl">Achievements</h3><List items={P.achievements}/><h3 className="mt-12 text-2xl">Certifications</h3><List items={P.certifications}/></S>
    <S id="journal" title="Journal"><Journal items={posts().map(({body,...p})=>p)}/></S>
    <S id="contact" title="Let’s build something intelligent."><p className="mt-6 max-w-2xl text-muted">I’m always open to meaningful conversations, research collaborations and opportunities to build impactful technology.</p><p className="mt-4 flex gap-5 underline"><a href={`mailto:${P.email}`}>{P.email}</a><a href={site.github}>GitHub</a></p><Contact/></S>
  </>;
}
