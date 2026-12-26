import {owner,query,folder,isLocal,type EventRow} from '@/weddings/db'
import {storage} from '@/weddings/storage'
import {randomUUID} from 'node:crypto'
import {mkdir,writeFile} from 'node:fs/promises'
import {join} from 'node:path'
import {NextResponse} from 'next/server'
export const runtime='nodejs'
const extensions:Record<string,string>={'image/jpeg':'jpg','image/png':'png','image/webp':'webp','video/mp4':'mp4','video/webm':'webm'}
export async function POST(req:Request){
 const o=await owner()
 if(!o)return NextResponse.json({error:'Sign in required'},{status:401})
 if(req.headers.get('content-type')?.includes('application/json')){
  const b=await req.json()
  if(!/^[0-9a-f-]{36}$/i.test(b.id)||!extensions[b.mime]||!Number.isInteger(b.size)||b.size<1||b.size>500000000)return NextResponse.json({error:'Invalid media'},{status:400})
  const [event]=await query<EventRow>('SELECT * FROM wedding_studio.weddings WHERE id=$1 AND owner_id=$2',[b.id,o])
  if(!event)return NextResponse.json({error:'Wedding unavailable'},{status:404})
  const asset=randomUUID(),path=b.id+'/'+asset+'.'+extensions[b.mime]
  const {data,error}=await storage().createSignedUploadUrl(path)
  if(error)return NextResponse.json({error:error.message},{status:503})
  await query('INSERT INTO wedding_studio.assets(id,wedding_id,path,mime,state) VALUES($1,$2,$3,$4,\'pending\')',[asset,b.id,path,b.mime])
  return NextResponse.json({upload:data,asset})
 }
 const form=await req.formData(),id=String(form.get('id')),file=form.get('file')
 if(!isLocal()||!/^[0-9a-f-]{36}$/i.test(id)||!(file instanceof File)||!extensions[file.type]||file.size>4000000)return NextResponse.json({error:'Use direct storage upload for production media.'},{status:400})
 const [event]=await query<EventRow>('SELECT * FROM wedding_studio.weddings WHERE id=$1 AND owner_id=$2',[id,o])
 if(!event)return NextResponse.json({error:'Wedding unavailable'},{status:404})
 const dir=join(folder,'media');await mkdir(dir,{recursive:true})
 const asset=randomUUID(),path=asset+'.'+extensions[file.type]
 await writeFile(join(dir,path),Buffer.from(await file.arrayBuffer()))
 await query('INSERT INTO wedding_studio.assets(id,wedding_id,path,mime) VALUES($1,$2,$3,$4)',[asset,id,path,file.type])
 return NextResponse.json({url:'/api/media/'+path})
}
export async function PUT(req:Request){
 const o=await owner(),b=await req.json()
 if(!o||!/^[0-9a-f-]{36}$/i.test(b.asset))return NextResponse.json({error:'Unauthorized'},{status:401})
 const [asset]=await query<{path:string}>('SELECT a.path FROM wedding_studio.assets a JOIN wedding_studio.weddings w ON w.id=a.wedding_id WHERE a.id=$1 AND w.owner_id=$2',[b.asset,o])
 if(!asset)return NextResponse.json({error:'Not found'},{status:404})
 const {error}=await storage().createSignedUrl(asset.path,60)
 if(error)return NextResponse.json({error:'Upload unavailable'},{status:400})
 await query('UPDATE wedding_studio.assets SET state=\'queued\' WHERE id=$1',[b.asset])
 return NextResponse.json({url:'/api/media/'+b.asset})
}
