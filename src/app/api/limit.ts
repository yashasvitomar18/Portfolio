const hits=new Map<string,number[]>();
export function limited(req:Request,key:string,max:number){const id=key+(req.headers.get("x-forwarded-for")??""),now=Date.now();const a=(hits.get(id)??[]).filter(t=>now-t<600000);a.push(now);hits.set(id,a);return a.length>max}
export const reply=(message:string,status=200)=>Response.json({message},{status});
