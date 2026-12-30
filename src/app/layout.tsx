import type { Metadata } from "next";
import Script from "next/script";
import Nav from "@/components/Nav";
import Effects from "@/components/Effects";
import Backdrop from "@/components/Backdrop";
import { Chat } from "@/components/Interactive";
import { site, sections } from "@/content/site";
import { email } from "@/content/profile";
import "./globals.css";
const url=process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000",title=`${site.name} | ${site.title}`;
export const metadata:Metadata={metadataBase:new URL(url),title:{default:title,template:`%s | ${site.name}`},description:site.tagline,openGraph:{title,description:site.tagline,type:"website"},twitter:{card:"summary",title,description:site.tagline}};
export default function Layout({children}:{children:React.ReactNode}){
  const src=process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL,id=process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
  return <html lang="en"><body className="font-sans antialiased">
    <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
    <div className="loader" aria-hidden>{site.name}<i/></div><Backdrop/><Nav/>
    <main id="main">{children}</main>
    <footer className="border-t border-white/10 px-6 pb-24 pt-10 text-sm text-muted"><p>{site.name}. {site.title}.</p><p className="mt-3 flex flex-wrap gap-4">{sections.map(s=><a key={s} href={`/#${s.toLowerCase()}`}>{s}</a>)}<a href={site.github}>GitHub</a><a href={`mailto:${email}`}>Email</a></p><p className="mt-3">© {new Date().getFullYear()}</p></footer>
    <Chat/><Effects/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"Person",name:site.name,jobTitle:site.title,sameAs:[site.github]})}}/>
    {src&&id&&<Script src={src} data-website-id={id}/>}
  </body></html>;
}
