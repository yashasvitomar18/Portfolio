"use client";
import { useState, type FormEvent } from "react";
const field="w-full rounded-lg border border-white/15 bg-surface p-3";
export function Contact(){
  const [s,set]=useState("");
  async function send(e:FormEvent<HTMLFormElement>){e.preventDefault();const f=e.currentTarget;set("Sending…");
    try{const r=await fetch("/api/contact",{method:"POST",body:JSON.stringify(Object.fromEntries(new FormData(f)))});const d=await r.json();set(d.message);if(r.ok)f.reset();}catch{set("Couldn’t send. Please email me directly.")}}
  return <form onSubmit={send} className="mt-8 grid max-w-xl gap-3">
    {["name","email","subject"].map(n=><input key={n} name={n} type={n==="email"?"email":"text"} required maxLength={150} aria-label={n} placeholder={n} className={field}/>)}
    <textarea name="message" required maxLength={3000} rows={5} aria-label="message" placeholder="message" className={field}/>
    <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden/>
    <button disabled={s==="Sending…"} className="rounded-full bg-ink px-6 py-3 text-night">Send message</button><p role="status">{s}</p></form>;
}
export function Chat(){
  const [open,setOpen]=useState(false),[busy,setBusy]=useState(false),[log,set]=useState<string[]>([]);
  async function ask(q:string){if(!q.trim()||busy)return;set(l=>[...l,"You: "+q]);setBusy(true);
    let a="The assistant is unavailable right now.";
    try{a=(await (await fetch("/api/chat",{method:"POST",body:JSON.stringify({q})})).json()).message}catch{}
    set(l=>[...l,a]);setBusy(false);}
  return <div className="fixed bottom-4 right-4 z-40 text-sm">
    {open&&<div className="mb-2 w-[min(22rem,90vw)] rounded-2xl border border-white/15 bg-graphite p-4">
      <div aria-live="polite" className="max-h-64 space-y-2 overflow-auto">{log.map((m,i)=><p key={i}>{m}</p>)}{busy&&<p>Typing…</p>}</div>
      {["What projects have you built?","Are you open to internships?"].map(q=><button key={q} onClick={()=>ask(q)} className="mr-2 mt-2 underline">{q}</button>)}
      <form onSubmit={e=>{e.preventDefault();const i=e.currentTarget.elements.namedItem("q") as HTMLInputElement;ask(i.value);i.value=""}}><input name="q" maxLength={300} aria-label="Your question" placeholder="Ask about my work" className={field+" mt-3"}/></form></div>}
    <button onClick={()=>setOpen(!open)} aria-expanded={open} className="ml-auto block rounded-full bg-titanium px-5 py-3 text-night">{open?"Close":"Ask my assistant"}</button></div>;
}
export function Journal({items}:{items:{slug:string;title:string;date:string;category:string;minutes:number}[]}){
  const [q,set]=useState(""),[c,setC]=useState("");
  return <div className="mt-8 max-w-3xl"><div className="flex gap-3"><input aria-label="Search articles" placeholder="Search articles" onChange={e=>set(e.target.value.toLowerCase())} className={field}/>
    <select aria-label="Category" onChange={e=>setC(e.target.value)} className={field+" max-w-40"}><option value="">All</option>{[...new Set(items.map(i=>i.category))].map(x=><option key={x}>{x}</option>)}</select></div>
    {items.filter(i=>i.title.toLowerCase().includes(q)&&(!c||i.category===c)).map(i=><a key={i.slug} href={`/journal/${i.slug}`} className="block border-b border-white/10 py-4">{i.title}<span className="block text-muted">{i.category}, {i.date}, {i.minutes} min read</span></a>)}</div>;
}
