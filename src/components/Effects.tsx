"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Effects(){
  const path=usePathname();
  useEffect(()=>{
    gsap.registerPlugin(ScrollTrigger);
    const mm=gsap.matchMedia();
    mm.add({wide:"(min-width: 900px) and (prefers-reduced-motion: no-preference)",narrow:"(max-width: 899px) and (prefers-reduced-motion: no-preference)"},(c)=>{
      const wide=c.conditions?.wide;
      gsap.utils.toArray<HTMLElement>(".scene").forEach((el,i)=>{
        gsap.fromTo(el,wide?{xPercent:i%2?12:-12,y:90,scale:.9,rotateX:9,opacity:0,filter:"blur(10px)",transformPerspective:1100}:{y:40,opacity:0},
          {xPercent:0,y:0,scale:1,rotateX:0,opacity:1,filter:"blur(0px)",ease:"none",clearProps:"filter",scrollTrigger:{trigger:el.parentElement,start:"top 95%",end:"top 45%",scrub:.6}});
        if(wide)gsap.to(el,{scale:.93,opacity:.25,y:-60,ease:"none",immediateRender:false,scrollTrigger:{trigger:el.parentElement,start:"bottom 45%",end:"bottom top",scrub:.6}});
      });
    });
    let mag:HTMLElement|null=null;
    const move=(e:PointerEvent)=>{
      if(e.pointerType!=="mouse")return;
      const t=e.target as HTMLElement,g=t.closest<HTMLElement>(".glass");
      if(g){const r=g.getBoundingClientRect();g.style.setProperty("--mx",`${e.clientX-r.left}px`);g.style.setProperty("--my",`${e.clientY-r.top}px`)}
      if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
      const b=t.closest<HTMLElement>(".mag");
      if(mag&&mag!==b)mag.style.translate="";
      mag=b;
      if(b){const r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.left-r.width/2)*.18}px ${(e.clientY-r.top-r.height/2)*.25}px`}
    };
    addEventListener("pointermove",move);
    return()=>{mm.revert();removeEventListener("pointermove",move)};
  },[path]);
  return null;
}
