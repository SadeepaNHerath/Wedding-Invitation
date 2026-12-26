import {folder,isLocal,query,owner} from '@/weddings/db'
import {storage} from '@/weddings/storage'
import {readFile} from 'node:fs/promises'
import {join} from 'node:path'
export async function GET(_:Request,{params}:{params:Promise<{asset:string}>}){
 const {asset}=await params
 if(isLocal()&&/^[0-9a-f-]{36}\.(jpg|png|webp|mp4|webm)$/.test(asset)){
  try{const b=await readFile(join(folder,'media',asset));const ext=asset.split('.').pop()!;return new Response(new Uint8Array(b),{headers:{'Content-Type':({jpg:'image/jpeg',png:'image/png',webp:'image/webp',mp4:'video/mp4',webm:'video/webm'} as Record<string,string>)[ext]}})}catch{return new Response(null,{status:404})}
 }
 if(!/^[0-9a-f-]{36}$/i.test(asset))return new Response(null,{status:404})
 const [a]=await query<{path:string,published:unknown,wedding_id:string}>('SELECT a.path,a.wedding_id,w.published FROM wedding_studio.assets a JOIN wedding_studio.weddings w ON w.id=a.wedding_id WHERE a.id=$1 AND a.state=\'ready\'',[asset])
 if(!a)return new Response(null,{status:404})
 const publicAsset=JSON.stringify(a.published).includes('/api/media/'+asset)
 if(!publicAsset){const o=await owner();const [w]=o?await query('SELECT id FROM wedding_studio.weddings WHERE id=$1 AND owner_id=$2',[a.wedding_id,o]):[];if(!w)return new Response(null,{status:404})}
 const {data,error}=await storage().createSignedUrl(a.path,300)
 return error?new Response(null,{status:404}):Response.redirect(data.signedUrl,307)
}
