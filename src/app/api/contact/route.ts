import { limited, reply } from "../limit";
export async function POST(req:Request){
  if(limited(req,"c",5))return reply("Too many messages. Try again later.",429);
  const d=await req.json().catch(()=>null);
  if(d?.website)return reply("Message sent.");
  const ok=(k:string,n:number)=>typeof d?.[k]==="string"&&d[k].trim()&&d[k].length<=n;
  if(!ok("name",150)||!ok("email",150)||!ok("subject",150)||!ok("message",3000)||!/^\S+@\S+\.\S+$/.test(d.email))return reply("Check the fields and try again.",400);
  const {RESEND_API_KEY:key,CONTACT_FROM_EMAIL:from,CONTACT_TO_EMAIL:to}=process.env;
  if(!key||!from||!to)return reply("The form isn’t connected yet. Please email me directly.",503);
  const r=await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:`Bearer ${key}`,"Content-Type":"application/json"},body:JSON.stringify({from,to,reply_to:d.email,subject:`Portfolio: ${d.subject}`,text:`${d.name} <${d.email}>\n\n${d.message}`})}).catch(()=>null);
  return r?.ok?reply("Message sent."):reply("Couldn’t send. Please email me directly.",502);
}
