import { projects } from "@/content/projects";
import { posts } from "@/content/journal";
export default function sitemap(){const u=process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000";return["",...projects.map(p=>`/projects/${p.slug}`),...posts().map(p=>`/journal/${p.slug}`)].map(p=>({url:u+p}))}
