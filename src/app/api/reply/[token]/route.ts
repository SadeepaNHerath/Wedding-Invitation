import {query,resolveGuest} from '@/weddings/db'
import {NextResponse} from 'next/server'
type Context={params:Promise<{token:string}>}
function result(g:{attending:number|null,note:string,version:number}){return g.attending===null?null:{attending:g.attending,note:g.note,version:g.version}}
export async function GET(_:Request,{params}:Context){
 const g=await resolveGuest((await params).token)
 return NextResponse.json(g?{reply:result(g)}:{error:'Invitation unavailable'}, {status:g?200:404,headers:{'Cache-Control':'no-store'}})
}
export async function POST(req:Request,{params}:Context){
 const g=await resolveGuest((await params).token)
 if(!g)return NextResponse.json({error:'Invitation unavailable'},{status:404})
 const b=await req.json().catch(()=>null)
 if(!b||!Number.isInteger(b.attending)||b.attending<0||b.attending>g.party.seats||!Number.isInteger(b.version)||typeof b.note!=='string'||b.note.length>1000)return NextResponse.json({error:'Invalid reply'},{status:400})
 const rows=await query<typeof g>('UPDATE wedding_studio.guests SET attending=$1,note=$2,version=version+1,updated_at=now() WHERE id=$3 AND generation=$4 AND active AND version=$5 AND (party->>\'seats\')::int >= $1 RETURNING *',[b.attending,b.note,g.id,g.generation,b.version])
 if(!rows.length){const latest=await resolveGuest((await params).token);return NextResponse.json({reply:latest?result(latest):null,error:'Reply changed'},{status:409})}
 return NextResponse.json({reply:result(rows[0])})
}
