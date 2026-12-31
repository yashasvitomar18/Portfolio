"use client";
import { useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import data from "@/content/skills.json";

export default function Skills(){
  const [on,set]=useState(0),[pick,setPick]=useState(0);
  const go=(i:number)=>{set((i+data.length)%data.length);setPick(0)};
  function keys(e:KeyboardEvent){
    const d=e.key==="ArrowRight"||e.key==="ArrowDown"?1:e.key==="ArrowLeft"||e.key==="ArrowUp"?-1:0;
    if(!d)return;e.preventDefault();const n=(on+d+data.length)%data.length;go(n);document.getElementById(`sk-${n}`)?.focus();
  }
  return <MotionConfig reducedMotion="user"><div className="mt-10 flex flex-col gap-3 lg:h-[36rem] lg:flex-row">
    {data.map((c,i)=>{const open=i===on,item=c.items[pick];return <div key={c.category} className={`glass flex min-w-0 flex-col overflow-hidden transition-[flex-grow] duration-700 ${open?"lg:grow-[14]":"lg:grow"} lg:basis-0`}>
      <button id={`sk-${i}`} onClick={()=>go(i)} onKeyDown={keys} aria-expanded={open}
        className={`p-4 text-left ${open?"metal text-3xl font-semibold md:text-4xl":"text-titanium lg:h-full lg:rotate-180 lg:text-lg lg:[writing-mode:vertical-rl]"}`}>{c.category}</button>
      <AnimatePresence>{open&&<motion.div initial={{opacity:0,x:60}} animate={{opacity:1,x:0}} transition={{duration:.5,delay:.2}} className="flex flex-1 flex-col p-4 pt-0 lg:min-w-[34rem]">
        <ul className={`grid min-h-0 flex-1 auto-rows-fr grid-cols-2 gap-3 overflow-y-auto pb-3 [perspective:900px] ${c.items.length>6?"md:grid-cols-3":""}`}>{c.items.map((s,j)=><motion.li key={s.name} initial={{opacity:0,y:30,rotateX:-50}} animate={{opacity:1,y:0,rotateX:0}} transition={{delay:.25+j*.05}} whileHover={{y:-6,rotateX:10,rotateY:-10}}>
          <button onClick={()=>setPick(j)} onMouseEnter={()=>setPick(j)} onFocus={()=>setPick(j)} aria-pressed={j===pick} className={`flex h-full w-full items-center gap-3 rounded-2xl border p-3 text-left text-sm ${j===pick?"border-white/60 bg-white/15":"border-white/15 bg-white/5"}`}>
            <span aria-hidden className="medal">{s.name.replace(/[^A-Za-z+]/g,"").slice(0,2)}</span><span><span className={c.items.length>8?"":"block text-xl"}>{s.name}</span>{c.items.length<=8&&<span className="mt-1 block text-muted">{s.note}</span>}</span></button></motion.li>)}</ul>
        <div aria-live="polite" className="mt-auto border-t border-white/20 pt-4"><p className="text-xl">{item.name}</p><p className="text-muted">{item.note}.</p>{item.used.length>0&&<p className="mt-1 text-sm text-titanium">Seen in {item.used.join(", ")}</p>}</div>
        <div className="mt-3 flex gap-3"><button onClick={()=>go(on-1)} className="mag rounded-full border border-white/25 px-4 py-2">Previous</button><button onClick={()=>go(on+1)} className="mag rounded-full border border-white/25 px-4 py-2">Next</button></div>
      </motion.div>}</AnimatePresence></div>})}
  </div></MotionConfig>;
}