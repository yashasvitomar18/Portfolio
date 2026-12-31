"use client";
/* eslint-disable @next/next/no-img-element */
import { useRef, useState, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { projects } from "@/content/projects";

type P=(typeof projects)[number];
const shots:Record<string,number>={"researchmate-ai":2,neurosense:3};
const src=(s:string,n:number)=>`/projects/${s==="researchmate-ai"?"researchmate":s}-${n}.png`;

// Add a slug here after saving public/projects/<slug>-diagram.png
const diagrams=new Set<string>([]);

function Art({slug}:{slug:string}){
  const line={stroke:"#d7d9df",strokeWidth:2,fill:"none"} as const,soft={fill:"#ffffff14",stroke:"#ffffff55"} as const;
  const art:Record<string,React.ReactNode>={
    "ai-video-assistant":<><rect x="30" y="30" width="210" height="135" rx="12" {...soft}/><path d="M118 75v45l40-22z" fill="#e8e9ee"/><path d="M45 148h180" {...line}/>{[40,62,84,106,128,150].map((y,i)=><path key={y} d={`M265 ${y}h${i%2?70:100}`} {...line}/>)}</>,
    "telecom-churn":<>{[60,95,45,120,80,140].map((h,i)=><rect key={i} x={40+i*34} y={170-h} width="22" height={h} {...soft}/>)}<path d="M40 150L100 110 150 125 210 70 250 80 350 35" {...line}/><circle cx="350" cy="35" r="6" fill="#fff"/></>,
    "kidney-disease":<><path d="M150 40C90 35 75 110 110 150s80 15 70-20-20-20-10-45 15-42-20-45z" {...soft}/>{[0,1,2].map(i=><rect key={i} x={230+i*38} y={50+i*12} width="28" height={100-i*24} {...soft}/>)}<path d="M180 100h45M40 100h320" stroke="#ffffff44" strokeDasharray="4 6"/></>,
    "mindora-ai":<>{[30,52,74].map(r=><circle key={r} cx="120" cy="100" r={r} {...line} strokeDasharray={`${r*4} ${r*3}`}/>)}{[55,90,125].map((y,i)=><rect key={y} x="230" y={y} width={130-i*30} height="18" rx="9" {...soft}/>)}</>,
  };
  return <svg viewBox="0 0 400 200" className="h-full w-full" aria-hidden>{art[slug]}</svg>;
}
function Visual({p,n=1}:{p:P;n?:number}){
  const [noAi,setNoAi]=useState(false);
  return <figure className="art relative aspect-video overflow-hidden rounded-xl">
    {shots[p.slug]?<img src={src(p.slug,n)} alt={`${p.name} screenshot ${n}`} loading="lazy" className="h-full w-full object-cover object-top"/>:!noAi?<><img src={`/projects/${p.slug}-ai.png`} alt={`AI-generated illustration for ${p.name}`} ref={el=>{if(el&&el.complete&&!el.naturalWidth)setNoAi(true)}} onError={()=>setNoAi(true)} className="h-full w-full object-cover"/><figcaption className="absolute bottom-2 right-3 rounded bg-black/60 px-2 text-xs">AI-generated illustration</figcaption></>:diagrams.has(p.slug)?<img src={`/projects/${p.slug}-diagram.png`} alt={`${p.name} architecture diagram`} loading="lazy" className="h-full w-full bg-white object-contain"/>:<><Art slug={p.slug}/><figcaption className="absolute bottom-2 right-3 text-xs text-muted">Illustration</figcaption></>}
  </figure>;
}
export default function Gallery(){
  const [p,set]=useState<P|null>(null),dlg=useRef<HTMLDialogElement>(null),[from,setFrom]=useState({x:0,y:0});
  function open(x:P,e:MouseEvent<HTMLElement>){
    const r=e.currentTarget.getBoundingClientRect();
    setFrom({x:r.left+r.width/2-innerWidth/2,y:r.top+r.height/2-innerHeight/2});set(x);
    requestAnimationFrame(()=>{dlg.current?.showModal();document.body.style.overflow="hidden"});
  }
  const close=()=>dlg.current?.close();
  return <>
    <div className="mt-10 grid gap-8 md:grid-cols-2">{projects.map(x=><button key={x.slug} onClick={e=>open(x,e)} className="glass tilt p-4 text-left">
      <Visual p={x}/><h3 className="metal mt-5 text-3xl font-semibold">{x.name}</h3><p className="mt-2 text-muted">{x.summary}</p>
      <span className="mt-4 flex flex-wrap gap-2">{x.stack.map(s=><span key={s} className="rounded-full border border-white/15 px-3 py-1 text-xs">{s}</span>)}</span>
      <span className="mt-5 block underline">View project</span></button>)}</div>
    <dialog ref={dlg} aria-label={p?.name} onClose={()=>{document.body.style.overflow="";set(null)}} onClick={e=>e.target===e.currentTarget&&close()}
      className="m-auto h-dvh max-h-none w-full max-w-none overflow-y-auto bg-transparent text-ink backdrop:bg-black/60 backdrop:backdrop-blur-md md:h-[90dvh] md:max-w-4xl">
      {p&&<motion.article key={p.slug} initial={{...from,scale:.45,opacity:0}} animate={{x:0,y:0,scale:1,opacity:1}} transition={{type:"spring",bounce:.12,duration:.6}} className="glass solid space-y-8 p-5 md:p-10">
        <button onClick={close} className="mag sticky top-2 z-10 ml-auto block rounded-full bg-ink px-5 py-2 text-night">Close</button>
        <Visual p={p}/><h2 className="metal text-4xl font-semibold md:text-5xl">{p.name}</h2>
        {[["Overview",p.summary],["Problem",p.problem],["Solution",p.model]].map(([h,t])=><section key={h}><h3 className="text-xl">{h}</h3><p className="mt-2 text-muted">{t}</p></section>)}
        <section><h3 className="text-xl">Key features</h3><ul className="mt-2 list-disc pl-5 text-muted">{p.features.map(f=><li key={f}>{f}</li>)}</ul></section>
        <section><h3 className="text-xl">Technology</h3><p className="mt-2 text-muted">{p.stack.join(", ")}</p></section>
        <section><h3 className="text-xl">Architecture</h3><ol className="mt-3 flex flex-col gap-2 md:flex-row">{p.flow.map(f=><li key={f} className="flex-1 rounded-lg border border-white/20 bg-white/5 p-3 text-sm">{f}</li>)}</ol>{diagrams.has(p.slug)&&<a href={`/projects/${p.slug}-diagram.png`} target="_blank" rel="noopener noreferrer"><img src={`/projects/${p.slug}-diagram.png`} alt={`${p.name} architecture diagram`} className="mt-4 w-full rounded-lg bg-white"/></a>}</section>
        {shots[p.slug]>1&&<section><h3 className="text-xl">Screenshots</h3><div className="mt-3 grid gap-3">{Array.from({length:shots[p.slug]-1},(_,i)=><Visual key={i} p={p} n={i+2}/>)}</div></section>}
        <p className="flex gap-5 underline"><a href={p.url}>GitHub repository</a><a href={`/projects/${p.slug}`}>Open as page</a></p>
      </motion.article>}
    </dialog>
  </>;
}