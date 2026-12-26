import {owner,query,newWedding,guestToken,type EventRow,type GuestRow,isLocal,sign} from '@/weddings/db'
import {validWedding,type Party,type Wedding} from '@/weddings/model'
import {randomUUID} from 'node:crypto'
import {NextResponse} from 'next/server'
import {cookies} from 'next/headers'
import ExcelJS from 'exceljs'
const json=(data:unknown,status=200)=>NextResponse.json(data,{status,headers:{'Cache-Control':'no-store'}})
export async function POST(req:Request){
 const b=await req.json().catch(()=>null)
 if(!b)return json({error:'Invalid request'},400)
 if(b.action==='login'){
  let session=''
  if(isLocal()&&b.password==='studio')session=await sign('local studio session')
  else if(process.env.SUPABASE_URL&&process.env.SUPABASE_ANON_KEY){
   const {createClient}=await import('@supabase/supabase-js')
   const {data}=await createClient(process.env.SUPABASE_URL,process.env.SUPABASE_ANON_KEY).auth.signInWithPassword({email:b.email,password:b.password})
   if(data.user&&process.env.STUDIO_USER_IDS?.split(',').includes(data.user.id))session=data.session?.access_token??''
  }
  if(!session)return json({error:'Sign in failed'},401)
  ;(await cookies()).set('studio',session,{httpOnly:true,secure:!isLocal(),sameSite:'lax',path:'/',maxAge:3600})
  return json({ok:true})
 }
 const o=await owner()
 if(!o)return json({error:'Sign in required'},401)
 if(b.action==='logout'){(await cookies()).delete('studio');return json({ok:true})}
 if(b.action==='create')return json({id:await newWedding(o)})
 if(typeof b.id!=='string'||!/^[0-9a-f-]{36}$/i.test(b.id))return json({error:'Invalid wedding'},400)
 const [event]=await query<EventRow>('SELECT * FROM wedding_studio.weddings WHERE id=$1 AND owner_id=$2',[b.id,o])
 if(!event)return json({error:'Wedding unavailable'},404)
 if(b.action==='draft'||b.action==='publish'){
  const w=b.w as Wedding
  if(!w||typeof w!=='object'||!Object.keys(w).every(k=>typeof w[k as keyof Wedding]==='string'))return json({error:'Invalid details'},400)
  if(b.action==='publish'&&!validWedding(w))return json({error:'Complete the wedding details before publishing'},400)
  if(b.action==='publish'){
   for(const url of [w.portrait,w.detail,w.video,w.poster].filter(Boolean)){
    if(url.startsWith('/images/'))continue
    const match=/^\/api\/media\/([0-9a-f-]{36})(?:\.(jpg|png|webp|mp4|webm))?$/i.exec(url)
    if(!match)return json({error:'Select media from this wedding'},400)
    const [asset]=await query<{state:string}>('SELECT state FROM wedding_studio.assets WHERE wedding_id=$1 AND (id::text=$2 OR path=$3)',[b.id,match[1],match[1]+'.'+match[2]])
    if(!asset||asset.state!=='ready')return json({error:'Media is still processing or belongs to another wedding. Try publishing again when ready.'},409)
   }
  }
  const rows=await query('UPDATE wedding_studio.weddings SET draft=$1, previous=CASE WHEN $2 THEN published ELSE previous END, published=CASE WHEN $2 THEN $1::jsonb ELSE published END, revision=revision+1 WHERE id=$3 AND owner_id=$4 AND revision=$5 RETURNING revision',[JSON.stringify(w),b.action==='publish',b.id,o,b.revision])
  return rows.length?json({ok:true}):json({error:'Wedding changed. Reload before saving.'},409)
 }
 if(b.action==='rollback'){
  await query('UPDATE wedding_studio.weddings SET published=previous, previous=published, revision=revision+1 WHERE id=$1 AND previous IS NOT NULL',[b.id]);return json({ok:true})
 }
 if(b.action==='guests'){
  if(!Array.isArray(b.rows)||b.rows.length>5000)return json({error:'Invalid list'},400)
  const rows=b.rows as (Party & {id?:string})[]
  if(rows.some(p=>!p.name?.trim()||!Number.isInteger(p.seats)||p.seats<1||p.seats>100)||new Set(rows.filter(p=>p.id).map(p=>p.id)).size!==rows.filter(p=>p.id).length)return json({error:'Invalid or duplicate rows'},400)
  for(const p of rows){
   const party={name:p.name.trim(),nameSi:p.nameSi||'',seats:p.seats,phone:p.phone||'',language:p.language==='si'?'si':'en'}
   if(p.id){
    if(!/^[0-9a-f-]{36}$/i.test(p.id))return json({error:'Invalid invitation ID'},400)
    const changed=await query('UPDATE wedding_studio.guests SET party=$1 WHERE id=$2 AND wedding_id=$3 AND (attending IS NULL OR attending <= $4) RETURNING id',[JSON.stringify(party),p.id,b.id,p.seats])
    if(!changed.length)return json({error:'Unknown invitation or seat limit below confirmed count'},409)
   }else await query('INSERT INTO wedding_studio.guests(id,wedding_id,party) VALUES($1,$2,$3)',[randomUUID(),b.id,JSON.stringify(party)])
  }
  return json({ok:true})
 }
 if(b.action==='status'||b.action==='replace'){
  const sql=b.action==='status'?'UPDATE wedding_studio.guests SET sent=$1 WHERE id=$2 AND wedding_id=$3':'UPDATE wedding_studio.guests SET generation=generation+1 WHERE id=$2 AND wedding_id=$3 AND $1::boolean IS NOT NULL'
  await query(sql,[!!b.sent,b.guestId,b.id]);return json({ok:true})
 }
 if(b.action==='export'){
  const guests=await query<GuestRow>('SELECT * FROM wedding_studio.guests WHERE wedding_id=$1 ORDER BY party->>\'name\'',[b.id])
  const book=new ExcelJS.Workbook(),sheet=book.addWorksheet('Guests')
  const links=b.kind==='links'
  sheet.addRow(links?['ID','Name','NameSi','Seats','Phone','Language','Link']:['Name','Reserved','Response','Attending','Updated'])
  for(const g of guests)sheet.addRow(links?[g.id,g.party.name,g.party.nameSi,g.party.seats,g.party.phone,g.party.language,g.active?new URL('/i/'+await guestToken(g),req.url).href:'']:[g.party.name,g.party.seats,g.attending===null?'Pending':g.attending===0?'Declined':'Attending',g.attending??0,g.updated_at??''])
  const buffer=await book.xlsx.writeBuffer()
  return new Response(new Uint8Array(buffer as ArrayBuffer),{headers:{'Content-Type':'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','Content-Disposition':'attachment; filename="'+b.kind+'.xlsx"','Cache-Control':'no-store'}})
 }
 return json({error:'Unknown action'},400)
}
export async function GET(){
 const o=await owner()
 if(!o)return json({authenticated:false,local:isLocal()})
 const weddings=await query<EventRow>('SELECT * FROM wedding_studio.weddings WHERE owner_id=$1',[o])
 const guests=await query<GuestRow>('SELECT g.* FROM wedding_studio.guests g JOIN wedding_studio.weddings w ON w.id=g.wedding_id WHERE w.owner_id=$1',[o])
 return json({authenticated:true,local:isLocal(),weddings,guests:await Promise.all(guests.map(async g=>({...g,token:await guestToken(g)})))})
}
