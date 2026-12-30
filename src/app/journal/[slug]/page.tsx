import { marked } from "marked";
import { notFound } from "next/navigation";
import { posts } from "@/content/journal";
export const dynamicParams=false;
export const generateStaticParams=()=>posts().map(({slug})=>({slug}));
export default async function Page({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params,all=posts(),p=all.find(x=>x.slug===slug);if(!p)notFound();
  const related=all.filter(x=>x.slug!==slug&&x.category===p.category);
  return <article className="prose-j mx-auto max-w-2xl bg-night/80 px-6 py-32"><a href="/#journal">Back to journal</a><h1 className="text-4xl">{p.title}</h1><p className="text-muted">{p.date}, {p.minutes} min read</p><div dangerouslySetInnerHTML={{__html:marked.parse(p.body) as string}}/>{related.map(r=><a key={r.slug} href={`/journal/${r.slug}`}>Related: {r.title}</a>)}</article>;
}
