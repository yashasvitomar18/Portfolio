import fs from "fs";
import { site } from "@/content/site";
import { education } from "@/content/education";
import * as P from "@/content/profile";
import Skills from "@/components/Skills";
import Gallery from "@/components/Gallery";
import { posts } from "@/content/journal";
import { Contact, Journal } from "@/components/Interactive";

type Repo={id:number;name:string;html_url:string;language:string|null;description:string|null;stargazers_count:number;pushed_at:string};
async function repos():Promise<Repo[]>{try{const t=process.env.GITHUB_TOKEN;const r=await fetch("https://api.github.com/users/yashasvitomar18/repos?sort=pushed&per_page=6",{headers:t?{Authorization:`Bearer ${t}`}:{},next:{revalidate:3600}});return r.ok?await r.json():[]}catch{return[]}}
const S=({id,title,children}:{id:string;title:string;children:React.ReactNode})=><section id={id} className="flex min-h-svh flex-col justify-center px-6 py-24 md:px-16"><div className="scene"><h2 className="metal text-5xl font-semibold tracking-tight md:text-7xl">{title}</h2>{children}</div></section>;
const List=({items}:{items:string[]})=><ul className="mt-6 max-w-3xl">{items.map(i=><li key={i} className="glass mb-3 border-l-4 border-l-titanium px-6 py-4 text-ink">{i}</li>)}</ul>;
const btn="mag rounded-full border border-white/25 bg-white/5 px-6 py-3 backdrop-blur";

export default async function Home(){
  const gh=await repos(),resume=fs.existsSync("public/resume.pdf"),photo=["me.jpg","me.jpeg","me.png"].find(f=>fs.existsSync(`public/${f}`));
  return <>
    <section id="home" className="rise flex min-h-svh flex-col justify-center px-6 md:px-16">
      {photo&&<img src={`/${photo}`} alt={site.name} width={160} height={160} className="glass mb-6 h-32 w-32 rounded-full! object-cover p-1.5 md:h-40 md:w-40"/>}
      <h1 className="metal text-6xl font-semibold tracking-tight md:text-8xl">{site.name}</h1>
      <p className="mt-6 text-xl text-titanium">{site.title}</p><p className="mt-2 text-muted">{site.tagline}</p>
      <div className="mt-10 flex flex-wrap gap-3"><a href="#projects" className="mag rounded-full bg-ink px-6 py-3 text-night">Explore my work</a>
        {resume?<><a href="/resume.pdf" className={btn}>View resume</a><a href="/resume.pdf" download className={btn}>Download resume</a></>:<button disabled className={btn+" text-muted"}>Resume coming soon</button>}</div>
      <p className="mt-8 text-sm text-muted">{site.availability}. Scroll to explore.</p>
    </section>
    <S id="about" title="About"><p className="glass mt-8 max-w-3xl p-8 text-2xl">{site.about} I care about research-minded thinking, careful data analysis and turning ideas into working applications, and I keep learning as I build.</p></S>
    <S id="education" title="Education"><List items={education.map(e=>`${e.year}: ${e.school}. ${e.detail}, ${e.score}`)}/></S>
    <S id="skills" title="Technical skills"><Skills/></S>
    <S id="projects" title="Projects"><Gallery/>
      <h3 className="mt-16 text-2xl">Recently updated on GitHub</h3>{gh.length?<List items={gh.map(r=>`${r.name} (${r.language??"mixed"}, ${r.stargazers_count} stars, updated ${r.pushed_at.slice(0,10)}) ${r.description??""}`)}/>:<p className="mt-4 text-muted">GitHub data is unavailable right now. <a className="underline" href={site.github}>See my profile</a>.</p>}</S>
    <S id="research" title="Research"><div className="glass mt-8 max-w-4xl p-8 md:p-12"><h3 className="text-2xl md:text-4xl">{P.research.title}</h3><p className="mt-6 text-titanium">{P.research.meta}</p><p className="mt-3 text-muted">Abstract and methodology will be added from the manuscript.</p></div></S>
    <S id="experience" title="Experience"><List items={P.experience}/><h3 className="mt-12 text-2xl">Leadership</h3><List items={P.leadership}/><h3 className="mt-12 text-2xl">Achievements</h3><List items={P.achievements}/><h3 className="mt-12 text-2xl">Certifications</h3><List items={P.certifications}/></S>
    <S id="journal" title="Journal"><Journal items={posts().map(({body,...p})=>p)}/></S>
    <S id="contact" title="Let’s build something intelligent."><p className="mt-6 max-w-2xl text-muted">I’m always open to meaningful conversations, research collaborations and opportunities to build impactful technology.</p><p className="mt-4 flex gap-5 underline"><a href={`mailto:${P.email}`}>{P.email}</a><a href={site.github}>GitHub</a><a href="https://linkedin.com/in/yashasvitomar">LinkedIn</a><a href="https://leetcode.com/u/yashasvitomar18">LeetCode</a></p><div className="glass mt-8 max-w-2xl px-6 pb-6"><Contact/></div></S>
  </>;
}
