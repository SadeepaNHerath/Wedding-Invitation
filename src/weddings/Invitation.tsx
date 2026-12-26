"use client"
import {useEffect,useState} from "react"
import type {ReactNode} from "react"
import {useReducedMotion,motion} from "framer-motion"
import {Volume2,VolumeX,MapPin,CalendarDays} from "lucide-react"
import ExperienceCover from "./ExperienceCover"
import WeddingCountdown from "./WeddingCountdown"
import {themes,type Wedding,type Party,type Reply} from "./model"
import {weddingAudio} from "@/lib/ambientAudio"
import "./experience.css"

function Chapter({className,id,children}:{className:string,id?:string,children:ReactNode}){
 const reduce=useReducedMotion()
 return <motion.section className={className} id={id}
  initial={reduce?false:{opacity:.7,y:20}}
  whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}}
  transition={{duration:.8,ease:[.22,1,.36,1]}}>
  <span className="iv-corner iv-corner-a" aria-hidden="true"/>
  <span className="iv-corner iv-corner-b" aria-hidden="true"/>
  <div className="iv-ornament" aria-hidden="true"/>
  {children}
 </motion.section>
}

export default function Invitation({wedding:w,party,token,showcase=false}:{wedding:Wedding,party?:Party,token?:string,showcase?:boolean}){
 const [si,setSi]=useState(party?.language==="si"),[sound,setSound]=useState(false)
 const [reply,setReply]=useState<Reply|null>(null),[count,setCount]=useState(1),[note,setNote]=useState(""),[status,setStatus]=useState("")
 const seats=party?.seats??2
 const art=w.theme==="film"?"ivory":w.theme==="silk"?"royal":"lotus"
 useEffect(()=>{if(token)fetch("/api/reply/"+token).then(r=>r.json()).then(d=>{if(d.reply){setReply(d.reply);setCount(d.reply.attending);setNote(d.reply.note)}}).catch(()=>{})},[token])
 useEffect(()=>{
  const visibility=()=>{if(document.hidden)weddingAudio.stop();else if(sound)weddingAudio.start()}
  document.addEventListener("visibilitychange",visibility)
  return ()=>{document.removeEventListener("visibilitychange",visibility);weddingAudio.stop()}
 },[sound])
 useEffect(()=>{
  if(!sound)return
  const seen=new Set<Element>()
  const observer=new IntersectionObserver(entries=>{
   for(const entry of entries)if(entry.isIntersecting&&!seen.has(entry.target)){seen.add(entry.target);weddingAudio.transition()}
  },{threshold:.45})
  document.querySelectorAll(".iv-sheet").forEach(el=>observer.observe(el))
  return ()=>observer.disconnect()
 },[sound])
 function toggleSound(){
  if(sound){weddingAudio.stop();setSound(false)}
  else{const playing=weddingAudio.start();setSound(playing);if(!playing)setStatus(si?"ශබ්දය ලබා ගත නොහැක.":"Sound is unavailable on this device.")}
 }
 async function submit(){
  if(!token){setStatus(si?"ආදර්ශ පිළිතුර සටහන් විය":"Sample reply recorded for this preview.");return}
  setStatus(si?"සුරකිමින්…":"Saving…")
  try{
   const r=await fetch("/api/reply/"+token,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({attending:count,note,version:reply?.version??0})})
   const d=await r.json()
   if(r.status===409&&d.reply){setReply(d.reply);setCount(d.reply.attending);setNote(d.reply.note);setStatus("Your reply changed on another device. Review the latest answer.");return}
   if(!r.ok)throw Error()
   setReply(d.reply);setCount(d.reply.attending);setStatus(si?"පිළිතුර සුරකින ලදී":"Your reply has been saved.")
  }catch{setStatus(si?"නැවත උත්සාහ කරන්න.":"Could not save. Please try again.")}
 }
 const name=si?w.brideSi+" සහ "+w.groomSi:w.bride+" & "+w.groom
 const date=new Date(w.date+"T12:00:00Z").toLocaleDateString(si?"si-LK":"en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"})
 const calendar="https://calendar.google.com/calendar/render?"+new URLSearchParams({action:"TEMPLATE",text:name,dates:w.date.replaceAll("-","")+"T"+w.start.replace(":","")+"00/"+w.date.replaceAll("-","")+"T"+w.end.replace(":","")+"00",ctz:"Asia/Colombo",location:w.venue+", "+w.address})
 return <main className={`iv-experience iv-${art}`} lang={si?"si":"en"}>
  <ExperienceCover w={w} party={party} si={si} date={date}/>
  <div className="iv-language"><button onClick={()=>setSi(!si)}>{si?"English":"සිංහල"}</button></div>
  <button className="iv-sound" onClick={toggleSound} aria-label={sound?(si?"ශබ්දය නවත්වන්න":"Mute sound"):(si?"ශබ්දය වාදනය කරන්න":"Play sound")} aria-pressed={sound} title={sound?"Mute sound":"Play sound"}>{sound?<Volume2 size={19}/>:<VolumeX size={19}/>}</button>
  <div className="iv-chapters" id="welcome">
   <Chapter className="iv-sheet iv-welcome">
    <p className="iv-small">{party?(si?(party.nameSi||party.name):party.name):(si?"නෑදෑ හිතමිතුරනි":"Family & Friends")}</p>
    <h2>{si?"ඔබට ආදරයෙන්":"With love"}</h2>
    <p>{si?w.wordingSi:w.wording}</p>
    <div className="iv-rule" aria-hidden="true"/>
    <p className="iv-small">{si?"විවාහ දිනයට තව":"Counting the days until"}</p>
    <WeddingCountdown date={w.date} start={w.start} si={si}/>
    <p className="iv-sheet-date">{date}</p>
   </Chapter>
   <Chapter className="iv-sheet iv-day" id="details">
    <h2>{si?"විවාහ විස්තර":"The wedding day"}</h2>
    <time className="iv-date-seal" dateTime={w.date}>
     <span>{new Date(w.date+"T12:00:00Z").toLocaleDateString(si?"si-LK":"en-GB",{weekday:"long",timeZone:"UTC"})}</span>
     <strong>{Number(w.date.slice(8,10))}</strong>
     <span>{new Date(w.date+"T12:00:00Z").toLocaleDateString(si?"si-LK":"en-GB",{month:"long",year:"numeric",timeZone:"UTC"})}</span>
    </time>
    <div className="iv-timeline">
     <div><strong>{w.start}</strong><span>{si?"පැමිණීම":"Gathering begins"}</span></div>
     <div><strong>{w.ceremony}</strong><span>{si?"පෝරුව":"Poruwa ceremony"}</span></div>
    </div>
    <div className="iv-rule" aria-hidden="true"/>
    <h3>{si?w.venueSi:w.venue}</h3><p>{si?w.addressSi:w.address}</p>
    <div className="iv-actions">
     <a href={w.maps} target="_blank" rel="noreferrer"><MapPin size={17}/>{si?"සිතියම":"Directions"}</a>
     <a href={calendar} target="_blank" rel="noreferrer"><CalendarDays size={17}/>{si?"දින දර්ශනයට":"Add to calendar"}</a>
    </div>
    {w.contact&&<p>{w.contact}</p>}
   </Chapter>
   {(w.portrait||w.detail||w.video)&&<Chapter className="iv-sheet iv-gallery">
    <h2>{si?"අපගේ ඡායාරූප":"Our photographs"}</h2>
    <div className="iv-photos">
     {w.portrait&&<figure><img src={w.portrait} alt={si?"යුවළගේ ඡායාරූපය":"Portrait of the couple"} loading="lazy"/></figure>}
     {w.detail&&w.detail!==w.portrait&&<figure><img src={w.detail} alt={si?"විවාහ ඡායාරූපය":"A detail from the couple’s photographs"} loading="lazy"/></figure>}
     {w.video&&<video src={w.video} poster={w.poster||w.portrait} controls playsInline preload="none"/>}
    </div>
   </Chapter>}
   <Chapter className="iv-sheet iv-reply" id="reply">
    <h2>RSVP</h2><p>{si?"ඔබට වෙන් කළ ආසන":"Seats reserved"} · {seats}</p>
    <form onSubmit={e=>{e.preventDefault();void submit()}}>
     <label>{si?"පැමිණෙන ගණන":"Number attending"}<select value={count} onChange={e=>setCount(Number(e.target.value))}>{Array.from({length:seats+1},(_,i)=><option key={i} value={i}>{i===0?(si?"පැමිණිය නොහැක":"Unable to attend"):i}</option>)}</select></label>
     <label>{si?"පණිවිඩය":"Note (optional)"}<textarea value={note} maxLength={1000} onChange={e=>setNote(e.target.value)}/></label>
     <button type="submit">{si?"පිළිතුර සුරකින්න":"Save RSVP"}</button>
     <p role="status">{status}</p>
    </form>
   </Chapter>
   <div className="iv-signoff"><span>❦</span><p>{name}</p><small>{date}</small></div>
  </div>
  {showcase&&<footer className="iv-footer"><div>{Object.entries(themes).map(([key,label])=><a key={key} href={"/?theme="+key}>{label}</a>)}</div><a href="/studio">{si?"Studio":"Wedding studio"}</a></footer>}
 </main>
}
