"use client"
import {useEffect,useState} from 'react'
import {sample,themes,type Wedding,type Party} from './model'
import Invitation from './Invitation'
import './studio.css'
type Event={id:string,draft:Wedding,published:Wedding|null,revision:number}
type Guest={id:string,wedding_id:string,party:Party,token:string,sent:boolean,attending:number|null}
type ImportRow=Party & {id?:string}
export default function Studio(){
 const [auth,setAuth]=useState<boolean|null>(null),[local,setLocal]=useState(false),[email,setEmail]=useState(''),[password,setPassword]=useState('')
 const [events,setEvents]=useState<Event[]>([]),[guests,setGuests]=useState<Guest[]>([]),[id,setId]=useState(''),[draft,setDraft]=useState<Wedding>(sample)
 const [tab,setTab]=useState('setup'),[message,setMessage]=useState(''),[preview,setPreview]=useState(false),[rows,setRows]=useState<ImportRow[]>([])
 const [name,setName]=useState(''),[seats,setSeats]=useState(1),[phone,setPhone]=useState(''),[edit,setEdit]=useState('')
 const event=events.find(e=>e.id===id)
 async function reload(select=id){
  const r=await fetch('/api/studio',{cache:'no-store'}),d=await r.json()
  setAuth(d.authenticated);setLocal(d.local)
  if(d.authenticated){setEvents(d.weddings);setGuests(d.guests);const next=d.weddings.find((e:Event)=>e.id===select)??d.weddings[0];setId(next?.id??'');if(next)setDraft(next.draft)}
 }
 useEffect(()=>{
  let active=true
  fetch('/api/studio',{cache:'no-store'}).then(r=>r.json()).then(d=>{
   if(!active)return
   setAuth(d.authenticated);setLocal(d.local)
   if(d.authenticated){setEvents(d.weddings);setGuests(d.guests);const first=d.weddings[0];if(first){setId(first.id);setDraft(first.draft)}}
  }).catch(()=>{if(active)setMessage('Could not load studio.')})
  return ()=>{active=false}
 },[])
 useEffect(()=>{
  if(!auth)return
  const refresh=()=>{fetch('/api/studio',{cache:'no-store'}).then(r=>r.json()).then(d=>{if(d.authenticated)setGuests(d.guests)}).catch(()=>{})}
  const timer=window.setInterval(refresh,15000)
  window.addEventListener('focus',refresh)
  return ()=>{window.clearInterval(timer);window.removeEventListener('focus',refresh)}
 },[auth])
 async function action(data:Record<string,unknown>){
  const r=await fetch('/api/studio',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,...data})})
  const d=await r.json()
  if(!r.ok){setMessage(d.error??'Request failed');return null}
  return d
 }
 async function run(actionName:string){
  const d=await action({action:actionName,w:draft,revision:event?.revision})
  if(d){await reload(d.id??id);setMessage(actionName==='publish'?'Invitation published':actionName==='draft'?'Draft saved':'Saved')}
 }
 async function login(){const d=await action({action:'login',email,password});if(d){setPassword('');await reload()}}
 async function saveRows(list:ImportRow[]){const d=await action({action:'guests',rows:list});if(d){setRows([]);setName('');setPhone('');setSeats(1);setEdit('');await reload();setMessage('Guest list saved')}}
 async function importFile(file:File){
  try{
   let data:Record<string,unknown>[]
   if(file.name.toLowerCase().endsWith('.csv')){
    const Papa=await import('papaparse');const parsed=Papa.default.parse<Record<string,string>>(await file.text(),{header:true,skipEmptyLines:true});if(parsed.errors.length)throw Error('Check CSV columns');data=parsed.data
   }else{
    const Excel=await import('exceljs');const book=new Excel.Workbook();await book.xlsx.load(await file.arrayBuffer());const sheet=book.worksheets[0];const headers:string[]=[];data=[]
    sheet.eachRow((row,n)=>{if(n===1){row.eachCell((c,i)=>{headers[i]=c.text.toLowerCase()});return}const item:Record<string,string>={};row.eachCell((c,i)=>{if(headers[i])item[headers[i]]=c.text});data.push(item)})
   }
   setRows(data.map(r=>{const v=Object.fromEntries(Object.entries(r).map(([k,v])=>[k.toLowerCase().trim(),String(v??'')]));return {id:v.id||undefined,name:v.name||'',nameSi:v.namesi||'',seats:Number(v.seats),phone:v.phone||'',language:v.language==='si'?'si':'en'}}))
   setMessage('Review imported rows before saving.')
  }catch{setMessage('Could not read the spreadsheet. Use Name, Seats, Phone, NameSi, Language and ID columns.')}
 }
 async function exportFile(kind:string){
  const r=await fetch('/api/studio',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,action:'export',kind})})
  if(!r.ok){setMessage('Export failed');return}
  const url=URL.createObjectURL(await r.blob()),a=document.createElement('a');a.href=url;a.download=kind+'.xlsx';a.click();URL.revokeObjectURL(url)
 }
 async function upload(file:File,field:'portrait'|'detail'|'video'){
  setMessage('Uploading media…')
  if(!local){
   const start=await fetch('/api/media',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,mime:file.type,size:file.size})})
   const ticket=await start.json()
   if(!start.ok){setMessage(ticket.error);return}
   const {Upload}=await import('tus-js-client')
   const endpoint=process.env.NEXT_PUBLIC_SUPABASE_URL?.replace('.supabase.co','.storage.supabase.co')
   if(!endpoint){setMessage('Configure the public storage endpoint.');return}
   await new Promise<void>((resolve,reject)=>{const upload=new Upload(file,{endpoint:endpoint+'/storage/v1/upload/resumable',headers:{'x-signature':ticket.upload.token},metadata:{bucketName:'wedding-media',objectName:ticket.upload.path,contentType:file.type,cacheControl:'300'},chunkSize:6*1024*1024,retryDelays:[0,1000,3000,5000],onError:reject,onSuccess:()=>resolve()});upload.start()})
   const finish=await fetch('/api/media',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({asset:ticket.asset})})
   const result=await finish.json()
   if(!finish.ok){setMessage(result.error);return}
   setDraft(w=>({...w,[field]:result.url}));setMessage('Media ready. Save the draft.');return
  }
  const form=new FormData();form.set('id',id);form.set('file',file)
  const r=await fetch('/api/media',{method:'POST',body:form});const d=await r.json()
  if(r.ok){setDraft(w=>({...w,[field]:d.url}));setMessage('Media ready. Save the draft to keep it.')}else setMessage(d.error??'Upload failed')
 }
 if(preview)return <><button className="studio-return" onClick={()=>setPreview(false)}>Return to studio</button><Invitation wedding={draft}/></>
 if(auth===null)return <p>Loading studio…</p>
 if(!auth)return <main className="studio"><h1>Wedding studio</h1><form onSubmit={e=>{e.preventDefault();login()}}>
  {!local&&<label>Email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label>}
  <label>{local?'Local studio password':'Password'}<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></label><button>Sign in</button>
  {local&&<p>Local development password is <code>studio</code>.</p>}<p role="status">{message}</p>
 </form></main>
 const list=guests.filter(g=>g.wedding_id===id)
 return <main className="studio"><header><h1>Wedding studio</h1><button onClick={async()=>{await action({action:'logout'});await reload()}}>Sign out</button></header>
 <div className="studio-bar"><select value={id} onChange={e=>{const next=events.find(v=>v.id===e.target.value);setId(e.target.value);if(next)setDraft(next.draft);setRows([])}}>{!events.length&&<option value="">No weddings</option>}{events.map(e=><option key={e.id} value={e.id}>{e.draft.bride||'Untitled'} & {e.draft.groom}</option>)}</select>
 <button onClick={async()=>{const d=await action({action:'create'});if(d)await reload(d.id)}}>New wedding</button></div>
 <p role="status">{message}</p>
 {event&&<><nav className="studio-bar">{['setup','guests','attendance'].map(t=><button key={t} aria-pressed={tab===t} onClick={()=>setTab(t)}>{t[0].toUpperCase()+t.slice(1)}</button>)}</nav>
 {tab==='setup'&&<section><h2>Wedding details</h2><label>Theme<select value={draft.theme} onChange={e=>setDraft({...draft,theme:e.target.value as Wedding['theme']})}>{Object.entries(themes).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label>
 <div className="studio-grid">{(['bride','groom','brideSi','groomSi','parents','parentsSi','wording','wordingSi','date','start','ceremony','end','venue','venueSi','address','addressSi','maps','contact'] as const).map(k=><label key={k}>{{bride:'Bride',groom:'Groom',brideSi:'Bride in Sinhala',groomSi:'Groom in Sinhala',parents:'Family wording',parentsSi:'Family wording in Sinhala',wording:'Invitation wording',wordingSi:'Invitation wording in Sinhala',date:'Date',start:'Start time',ceremony:'Poruwa time',end:'End time',venue:'Venue',venueSi:'Venue in Sinhala',address:'Address',addressSi:'Address in Sinhala',maps:'Maps URL',contact:'Contact details'}[k]}
 <input type={k==='date'?'date':['start','ceremony','end'].includes(k)?'time':'text'} value={draft[k]} onChange={e=>setDraft({...draft,[k]:e.target.value})}/></label>)}</div>
 <h2>Scene media</h2>{(['portrait','detail','video'] as const).map(k=><label key={k}>{k}<input type="file" accept={k==='video'?'video/mp4,video/webm':'image/*'} onChange={e=>{const f=e.target.files?.[0];if(f)upload(f,k)}}/><small>{draft[k]?'Media assigned':'No media assigned'}</small></label>)}
 <div className="studio-bar"><button onClick={()=>setPreview(true)}>Preview</button><button onClick={()=>run('draft')}>Save draft</button><button onClick={()=>run('publish')}>Publish</button>{event.published&&<button onClick={()=>run('rollback')}>Restore previous publication</button>}</div></section>}
 {tab==='guests'&&<section><h2>Guest list</h2><label>Import Excel or CSV<input type="file" accept=".xlsx,.csv" onChange={e=>{if(e.target.files?.[0])importFile(e.target.files[0])}}/></label>
 {rows.length>0&&<div><h3>Review import</h3>{rows.map((r,i)=><p key={i}>{r.name} · {r.seats} seats {rows.filter(v=>v.name.toLowerCase()===r.name.toLowerCase()).length>1?'Possible duplicate':''}</p>)}<button onClick={()=>saveRows(rows)}>Confirm import</button><button onClick={()=>setRows([])}>Cancel</button></div>}
 <form onSubmit={e=>{e.preventDefault();saveRows([{id:edit||undefined,name,nameSi:'',phone,seats,language:'en'}])}}>
 <label>Greeting name<input value={name} onChange={e=>setName(e.target.value)} required/></label><label>Seats<input type="number" min={1} max={100} value={seats} onChange={e=>setSeats(Number(e.target.value))}/></label><label>WhatsApp number<input value={phone} onChange={e=>setPhone(e.target.value)}/></label><button>{edit?'Save guest':'Add guest'}</button>{edit&&<button type="button" onClick={()=>{setEdit('');setName('');setPhone('');setSeats(1)}}>Cancel</button>}</form>
 <button onClick={()=>exportFile('links')}>Export links</button>
 {list.map(g=>{const url=typeof window==='undefined'?'':location.origin+'/i/'+g.token;return <article key={g.id}><strong>{g.party.name}</strong> · {g.party.seats} seats · {g.sent?'Sent':'Pending'}
 <div className="studio-bar"><button onClick={()=>{setEdit(g.id);setName(g.party.name);setSeats(g.party.seats);setPhone(g.party.phone)}}>Edit</button><button onClick={()=>navigator.clipboard.writeText(url)}>Copy link</button>
 <a target="_blank" rel="noreferrer" href={'https://wa.me/'+g.party.phone.replace(/\D/g,'')+'?text='+encodeURIComponent('Dear '+g.party.name+',\n\nWe would love to have you at our wedding.\n\n'+url)}>WhatsApp</a>
 <button onClick={()=>action({action:'status',guestId:g.id,sent:!g.sent}).then(()=>reload())}>{g.sent?'Mark pending':'Mark sent'}</button></div></article>})}</section>}
 {tab==='attendance'&&<section><h2>Attendance</h2><p>{list.filter(g=>g.attending===null).length} invitations pending · {list.reduce((n,g)=>n+(g.attending??0),0)} attending</p><button onClick={()=>exportFile('attendance')}>Export Excel report</button>{list.map(g=><article key={g.id}>{g.party.name} · {g.attending===null?'Pending':g.attending===0?'Declined':g.attending+' attending'}</article>)}</section>}</>}
 </main>
}
