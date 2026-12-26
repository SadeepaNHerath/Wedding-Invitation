import 'server-only'
import {mkdir,readFile,writeFile} from 'node:fs/promises'
import {randomBytes,randomUUID,createHmac,timingSafeEqual} from 'node:crypto'
import {join} from 'node:path'
import {Pool} from 'pg'
import {PGlite} from '@electric-sql/pglite'
import {cookies} from 'next/headers'
import {createClient} from '@supabase/supabase-js'
import {sample,type Wedding,type Party} from './model'
export const folder=join(process.cwd(),'.wedding-studio')
type Engine={query:(sql:string,args?:unknown[])=>Promise<{rows:Record<string,unknown>[]}>}
const runtime=globalThis as typeof globalThis & {weddingDb?:Promise<Engine>, weddingKey?:Promise<string>}
export function isLocal(){return !process.env.DATABASE_URL && !process.env.VERCEL && (process.env.NODE_ENV!=='production'||process.env.WEDDING_LOCAL==='1')}
async function initialize(){
 let db:Engine
 if(process.env.DATABASE_URL) db=new Pool({connectionString:process.env.DATABASE_URL,max:3})
 else if(isLocal()){await mkdir(folder,{recursive:true});db=new PGlite(join(folder,'database'))}
 else throw new Error('Configure the studio database.')
 for(const sql of [
  'CREATE SCHEMA IF NOT EXISTS wedding_studio',
  'CREATE TABLE IF NOT EXISTS wedding_studio.weddings(id uuid primary key, owner_id text not null, draft jsonb not null, published jsonb, previous jsonb, revision int not null default 0)',
  'CREATE TABLE IF NOT EXISTS wedding_studio.guests(id uuid primary key, wedding_id uuid not null references wedding_studio.weddings(id), party jsonb not null, generation int not null default 1, active boolean not null default true, sent boolean not null default false, attending int, note text not null default \'\', version int not null default 0, updated_at timestamptz)',
  'CREATE INDEX IF NOT EXISTS guests_wedding_idx ON wedding_studio.guests(wedding_id)',
  'CREATE TABLE IF NOT EXISTS wedding_studio.assets(id uuid primary key,wedding_id uuid not null references wedding_studio.weddings(id), path text not null, mime text not null, state text not null default \'ready\')'
 ])await db.query(sql)
 return db
}
export async function query<T>(sql:string,args:unknown[]=[]):Promise<T[]>{
 const db=await(runtime.weddingDb??=initialize().catch(e=>{delete runtime.weddingDb;throw e}))
 return (await db.query(sql,args)).rows as T[]
}
export async function secret(){
 if(process.env.INVITATION_SECRET)return process.env.INVITATION_SECRET
 if(!isLocal())throw new Error('Configure INVITATION_SECRET.')
 return runtime.weddingKey??=(async()=>{await mkdir(folder,{recursive:true});const file=join(folder,'key');try{await writeFile(file,randomBytes(48).toString('hex'),{flag:'wx',mode:0o600})}catch(e){if((e as NodeJS.ErrnoException).code!=='EEXIST')throw e}return readFile(file,'utf8')})()
}
export async function sign(value:string){return createHmac('sha256',await secret()).update(value).digest('base64url')}
export function same(a:string,b:string){const x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&timingSafeEqual(x,y)}
export async function owner(){
 const jar=await cookies()
 if(isLocal()&&same(jar.get('studio')?.value??'',await sign('local studio session')))return 'local'
 const token=jar.get('studio')?.value
 if(!token||!process.env.SUPABASE_URL||!process.env.SUPABASE_ANON_KEY)return null
 const {data}=await createClient(process.env.SUPABASE_URL,process.env.SUPABASE_ANON_KEY).auth.getUser(token)
 return data.user?.id && process.env.STUDIO_USER_IDS?.split(',').includes(data.user.id)?data.user.id:null
}
export type EventRow={id:string,draft:Wedding,published:Wedding|null,previous:Wedding|null,revision:number}
export type GuestRow={id:string,wedding_id:string,party:Party,generation:number,active:boolean,sent:boolean,attending:number|null,note:string,version:number,updated_at:string|null}
export async function guestToken(g:GuestRow){return g.id+'.'+await sign(['invitation',g.wedding_id,g.id,g.generation].join('/'))}
export async function resolveGuest(token:string){
 const id=token.split('.')[0]
 if(!/^[0-9a-f-]{36}$/i.test(id))return null
 const [g]=await query<GuestRow & {published:Wedding}>('SELECT g.*, w.published FROM wedding_studio.guests g JOIN wedding_studio.weddings w ON w.id=g.wedding_id WHERE g.id=$1 AND g.active AND w.published IS NOT NULL',[id])
 return g&&same(token,await guestToken(g))?g:null
}
export async function newWedding(o:string){const id=randomUUID();await query('INSERT INTO wedding_studio.weddings(id,owner_id,draft) VALUES($1,$2,$3)',[id,o,JSON.stringify({...sample,bride:'',groom:'',brideSi:'',groomSi:'',venue:'',venueSi:'',maps:'',address:'',addressSi:'',portrait:'',detail:'',date:''})]);return id}
