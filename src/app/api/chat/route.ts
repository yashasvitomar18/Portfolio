import { limited, reply } from "../limit";
import * as P from "@/content/profile";
import { projects } from "@/content/projects";
import { education } from "@/content/education";
import { site } from "@/content/site";
const facts:[RegExp,unknown][]=[[/project|built|researchmate|video|churn|kidney|neurosense|mindora/i,projects.map(p=>`${p.name}: ${p.summary} ${p.model}`)],[/educat|study|school|cgpa|degree/i,education],[/skill|tech/i,P.skills],[/research|paper/i,P.research],[/experience|mentor|lead/i,[P.experience,P.leadership]],[/certif/i,P.certifications],[/intern|available|open/i,site.availability],[/contact|email/i,P.email],[/about|who/i,site.about]];
const text=(v:unknown):string=>typeof v==="string"?v:Object.values(v as object).map(text).join("; ");
export async function POST(req:Request){
  if(limited(req,"a",15))return reply("Too many questions. Try again later.",429);
  const {q}=await req.json().catch(()=>({}));
  if(typeof q!=="string"||!q||q.length>300)return reply("Ask a shorter question.",400);
  const mock=()=>{const f=facts.find(([r])=>r.test(q));return reply(f?text(f[1]):"That detail isn’t available yet.")};
  const key=process.env.GEMINI_API_KEY;if(!key)return mock();
  const system=`Answer questions about ${site.name} using only these facts. If absent, say the detail is not available. Be brief.\n${JSON.stringify(facts.map(f=>f[1]))}`;
  try{const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${process.env.GEMINI_MODEL||"gemini-flash-latest"}:generateContent`,{method:"POST",headers:{"x-goog-api-key":key,"Content-Type":"application/json"},body:JSON.stringify({system_instruction:{parts:[{text:system}]},contents:[{role:"user",parts:[{text:q}]}]})});
    const a=(await r.json()).candidates?.[0]?.content?.parts?.[0]?.text;return a?reply(a):mock();}catch{return mock()}
}
