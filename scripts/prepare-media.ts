import {Pool} from 'pg'
import {createClient} from '@supabase/supabase-js'
import {mkdtemp,writeFile,readFile,rm} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {promisify} from 'node:util'
import {execFile} from 'node:child_process'
const run=promisify(execFile)
if(!process.env.DATABASE_URL||!process.env.SUPABASE_URL||!process.env.SUPABASE_SERVICE_ROLE_KEY)throw new Error('Configure database and storage credentials')
const db=new Pool({connectionString:process.env.DATABASE_URL})
const bucket=createClient(process.env.SUPABASE_URL,process.env.SUPABASE_SERVICE_ROLE_KEY,{auth:{persistSession:false}}).storage.from('wedding-media')
try{
 while(true){
  const {rows}=await db.query("UPDATE wedding_studio.assets SET state='processing' WHERE id=(SELECT id FROM wedding_studio.assets WHERE state='queued' ORDER BY id FOR UPDATE SKIP LOCKED LIMIT 1) RETURNING *")
  if(!rows.length)break
  const asset=rows[0],dir=await mkdtemp(join(tmpdir(),'wedding-media-'))
  try{
   const original=await bucket.download(asset.path)
   if(original.error)throw original.error
   const input=join(dir,'original'),video=asset.mime.startsWith('video/'),output=join(dir,video?'prepared.mp4':'prepared.webp')
   await writeFile(input,Buffer.from(await original.data.arrayBuffer()))
   await run('ffmpeg',['-v','error','-y','-i',input,...(video?['-an','-t','20','-vf',"scale='min(1280,iw)':-2",'-c:v','libx264','-pix_fmt','yuv420p','-movflags','+faststart']:['-vf',"scale='min(1600,iw)':-2",'-frames:v','1']),output],{timeout:300000})
   const path=asset.path+'.prepared.'+(video?'mp4':'webp'),mime=video?'video/mp4':'image/webp'
   const saved=await bucket.upload(path,await readFile(output),{contentType:mime,upsert:true})
   if(saved.error)throw saved.error
   await db.query("UPDATE wedding_studio.assets SET path=$1,mime=$2,state='ready' WHERE id=$3",[path,mime,asset.id])
  }catch(err){console.error('Media preparation failed',asset.id,err);await db.query("UPDATE wedding_studio.assets SET state='failed' WHERE id=$1",[asset.id])}
  finally{await rm(dir,{recursive:true,force:true})}
 }
}finally{await db.end()}
