import { notFound } from "next/navigation";
import { projects } from "@/content/projects";
export const generateStaticParams=()=>projects.map(({slug})=>({slug}));
type Props={params:Promise<{slug:string}>};
const find=async({params}:Props)=>{const {slug}=await params;return projects.find(p=>p.slug===slug)};
export async function generateMetadata(props:Props){const p=await find(props);return{title:p?.name,description:p?.summary,alternates:{canonical:`/projects/${p?.slug}`}}}
export default async function Page(props:Props){
  const p=await find(props);if(!p)notFound();
  return <article className="mx-auto max-w-3xl space-y-8 bg-night/80 px-6 py-32"><a href="/#projects" className="underline">All projects</a><h1 className="metal text-5xl font-semibold">{p.name}</h1>
    {[["Overview",p.summary],["Problem",p.problem],["Model or approach",p.model],["Technology",p.stack.join(", ")]].map(([h,t])=><section key={h}><h2 className="text-2xl">{h}</h2><p className="mt-2 text-muted">{t}</p></section>)}
    <section><h2 className="text-2xl">Features</h2><ul className="mt-2 list-disc pl-5 text-muted">{p.features.map(f=><li key={f}>{f}</li>)}</ul></section>
    <section><h2 className="text-2xl">Architecture</h2><ol className="mt-3">{p.flow.map(f=><li key={f} className="mb-2 border-l-2 border-titanium bg-surface p-3">{f}</li>)}</ol></section>
    <a href={p.url} className="inline-block underline">View the repository</a></article>;
}
