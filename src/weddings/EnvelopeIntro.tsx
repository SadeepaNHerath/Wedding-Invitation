"use client"
import {useId,useRef} from "react"
import {motion,useScroll,useTransform,useReducedMotion} from "framer-motion"
import {ChevronDown,Volume2,VolumeX} from "lucide-react"
import type {Wedding,Party} from "./model"
import "./envelope.css"

function Engraving(){
 return <g fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
  <path d="M8 184 C40 156 75 145 112 108 S169 47 196 9 M27 177 C66 181 101 170 131 145 S181 97 207 67 M47 161 C42 123 53 91 73 64 S104 24 112 3"/>
  {[[38,164,-48],[62,148,-42],[85,130,-39],[108,109,-32],[131,84,-26],[153,59,-18],[174,34,-13],[64,174,55],[92,166,49],[119,150,45],[145,130,37],[168,106,31],[192,81,27],[49,133,-65],[55,107,-54],[69,80,-42],[88,51,-29],[103,24,-19]].map(([x,y,a],i)=>
   <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}>
    <path d="M0 0 C-12 -10 -15 -28 -4 -46 C9 -31 13 -12 0 0Z"/>
    <path d="M0 0 Q-4 -22 -4 -43 M-2 -10 L-10 -20 M-3 -19 L-11 -29 M-3 -27 L-9 -36 M-2 -10 L6 -20 M-3 -19 L5 -30 M-4 -27 L1 -36" strokeWidth=".65"/>
   </g>)}
  {[[45,150,1.05],[91,111,.7],[154,94,.62]].map(([x,y,s],j)=><g key={j} transform={`translate(${x} ${y}) scale(${s})`}>
   {Array.from({length:8},(_,i)=><g key={i} transform={`rotate(${i*45})`}>
    <path d="M0 1 C-12 -4 -17 -15 -9 -24 Q-1 -31 9 -23 C17 -13 10 -5 0 1Z"/>
    <path d="M0 0 Q-8 -12 -4 -22 M1 0 Q5 -12 5 -21" strokeWidth=".65"/>
   </g>)}
   <circle r="5"/><circle r="2"/>
  </g>)}
 </g>
}
function Seal({initials}:{initials:string}){
 const id=useId().replace(/:/g,"")
 const points=Array.from({length:72},(_,i)=>{
  const a=i*Math.PI*2/72,r=40+1.9*Math.sin(i*1.8)+1.4*Math.cos(i*.7)
  return [50+r*Math.cos(a),50+r*Math.sin(a)]
 })
 const path=points.map(([x,y],i)=>`${i?"L":"M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ")+"Z"
 return <svg viewBox="0 0 100 100" aria-hidden="true">
  <defs><radialGradient id={id+"wax"} cx="35%" cy="24%" r="78%">
   <stop stopColor="#f1d398"/><stop offset=".36" stopColor="#c49b58"/><stop offset=".72" stopColor="#9a6834"/><stop offset=".89" stopColor="#d5ac69"/><stop offset="1" stopColor="#795025"/>
  </radialGradient><linearGradient id={id+"face"} x2=".8" y2="1"><stop stopColor="#e5c17a"/><stop offset=".5" stopColor="#bb914f"/><stop offset="1" stopColor="#a37738"/></linearGradient></defs>
  <path d={path} fill={`url(#${id}wax)`} stroke="#8e602d" strokeWidth="1"/>
  <circle cx="50" cy="49" r="30" fill={`url(#${id}face)`} stroke="#e9c782" strokeWidth="1.8"/>
  <circle cx="50" cy="49" r="26" fill="none" stroke="#89612d" strokeWidth="1"/>
  <path d="M37 62 Q29 52 36 42 M63 62 Q71 52 64 42 M36 53 l-5 -4 M38 58 l-5 -2 M64 53 l5 -4 M62 58 l5 -2" fill="none" stroke="#8d602b" strokeWidth="1.2"/>
  <text x="50" y="55" textAnchor="middle" fontFamily="Invitation Script, cursive" fontSize="21" fill="#785225">{initials}</text>
 </svg>
}
function Ribbon(){
 const id=useId().replace(/:/g,"")
 return <svg viewBox="0 0 160 100" aria-hidden="true">
  <defs><linearGradient id={id+"satin"} x1="0" y1="0" x2=".7" y2="1">
   <stop stopColor="#fff8e8"/><stop offset=".24" stopColor="#c4b49d"/><stop offset=".42" stopColor="#f8edda"/><stop offset=".68" stopColor="#a99b86"/><stop offset=".84" stopColor="#e8ddc8"/><stop offset="1" stopColor="#9c8a72"/>
  </linearGradient></defs>
  <g fill={`url(#${id}satin)`} stroke="#ad9b81" strokeWidth=".8">
   <path d="M78 44 Q54 51 40 92 L56 82 L61 97 Q67 68 84 51Z"/>
   <path d="M83 46 Q111 53 127 90 L110 82 L105 96 Q96 67 76 51Z"/>
   <path d="M79 43 C58 12 27 5 13 17 C5 27 18 47 32 53 C50 60 66 50 79 46Z"/>
   <path d="M81 43 C102 12 133 5 147 17 C155 27 142 47 128 53 C110 60 94 50 81 46Z"/>
   <path d="M78 37 Q84 34 89 42 L88 53 Q80 58 72 51 L72 43Z"/>
  </g>
  <path d="M16 22 Q39 29 72 43 M144 22 Q121 29 88 43 M32 50 Q54 44 72 45 M128 50 Q106 44 88 45" fill="none" stroke="#92836f" opacity=".6"/>
 </svg>
}
export default function EnvelopeIntro({w,party,si,sound,toggleSound,setSi}:{w:Wedding,party?:Party,si:boolean,sound:boolean,toggleSound:()=>void,setSi:(v:boolean)=>void}){
 const ref=useRef<HTMLElement>(null)
 const {scrollYProgress}=useScroll({target:ref,offset:["start start","end start"]})
 const reduce=useReducedMotion()
 const flap=useTransform(scrollYProgress,[0,.08,.5,1],[0,0,-175,-175])
 const sealOpacity=useTransform(scrollYProgress,[0,.08,.2],[1,1,0])
 const paperY=useTransform(scrollYProgress,[0,.15,.65,1],["0%","0%","-45%","-65%"])
 const envelopeY=useTransform(scrollYProgress,[0,.55,1],["0%","5%","55%"])
 const envelopeOpacity=useTransform(scrollYProgress,[0,.65,1],[1,1,0])
 const titleOpacity=useTransform(scrollYProgress,[0,.22,.5],[1,1,0])
 const id=useId().replace(/:/g,"")
 const silk=w.theme==="silk", floral=w.theme==="araliya"
 const palette=silk?["#782d43","#541e31","#361321","#b97d88"]:floral?["#f7e9cc","#e1ccaa","#bba481","#fff5df"]:["#f6efdf","#e0d3bd","#b2a18a","#fff9ea"]
 function open(){document.getElementById("invitation-start")?.scrollIntoView({behavior:reduce?"instant":"smooth"})}
 return <section ref={ref} className={`envelope-scroll envelope-${w.theme}`} aria-label={si?"ආරාධනාව":"Wedding invitation envelope"}>
  <div className="envelope-sticky">
   <div className="envelope-wall-art wall-tl" aria-hidden="true"><svg viewBox="0 0 220 200"><Engraving/></svg></div>
   <div className="envelope-wall-art wall-br" aria-hidden="true"><svg viewBox="0 0 220 200"><Engraving/></svg></div>
   <div className="envelope-controls">
    <button onClick={toggleSound} aria-label={sound?"Mute sound":"Play sound"}>{sound?<Volume2 size={16}/>:<VolumeX size={16}/>}</button>
    <button onClick={()=>setSi(!si)}>{si?"EN":"සිංහල"}</button>
   </div>
   <motion.div className="envelope-heading" style={reduce?undefined:{opacity:titleOpacity}}>
    <p>{si?"ඔබට ආරාධනා":"You’re invited"}</p>
    <span>{party?(si?(party.nameSi||party.name):party.name):(si?"අපගේ ආදරණීය නෑදෑ හිතමිතුරන්ට":"For Family & Friends")}</span>
   </motion.div>
   <div className="envelope-object">
    <motion.div className="envelope-letter" style={reduce?undefined:{y:paperY}}>
     <span>{si?"විවාහ මංගල්‍යය":"The wedding of"}</span>
     <strong>{si?w.brideSi:w.bride} <i>&</i> {si?w.groomSi:w.groom}</strong>
     <span>{new Date(w.date+"T12:00:00Z").toLocaleDateString(si?"si-LK":"en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"})}</span>
    </motion.div>
    <motion.div className="envelope-body" style={reduce?undefined:{y:envelopeY,opacity:envelopeOpacity}}>
     <div className="envelope-back"/>
     <svg className="envelope-front" viewBox="0 0 600 390" preserveAspectRatio="none" aria-hidden="true">
      <defs>
       <linearGradient id={id+"front"} x1="0" y1="0" x2=".8" y2="1"><stop stopColor={palette[0]}/><stop offset=".55" stopColor={palette[1]}/><stop offset="1" stopColor={palette[0]}/></linearGradient>
       <linearGradient id={id+"bottom"} x1="0" y1="0" x2=".8" y2="1"><stop stopColor={palette[0]}/><stop offset=".6" stopColor={palette[1]}/><stop offset="1" stopColor={palette[0]}/></linearGradient>
       <filter id={id+"grain"}><feTurbulence type="fractalNoise" baseFrequency=".65" numOctaves="3" stitchTiles="stitch"/></filter>
      </defs>
      <path d="M0 80 L300 245 L600 80 V390 H0Z" fill={`url(#${id}front)`}/>
      <path d="M0 390 L250 228 Q300 200 350 228 L600 390Z" fill={`url(#${id}bottom)`}/>
      <path d="M0 390 L250 228 Q300 200 350 228 L600 390" stroke={palette[2]} strokeWidth="1.5" fill="none"/>
      <path d="M1 82 L248 221 M599 82 L352 221" stroke={palette[2]} strokeWidth="1.4" fill="none"/>
      {silk&&<>
       <defs><clipPath id={id+"frontclip"}><path d="M0 80 L300 245 L600 80 V390 H0Z"/></clipPath></defs>
       <g clipPath={`url(#${id}frontclip)`} opacity=".8">
        <image href="/images/floral-emboss-wine.png" x="-34" y="218" width="290" height="165"/>
        <image href="/images/floral-emboss-wine.png" x="-34" y="218" width="290" height="165" transform="translate(600 0) scale(-1 1)"/>
       </g>
      </>}
      <path d="M0 80 L300 245 L600 80 V390 H0Z" filter={`url(#${id}grain)`} opacity=".075"/>
     </svg>
     <motion.div className="envelope-flap" style={reduce?undefined:{rotateX:flap}}>
      <svg viewBox="0 0 600 248" preserveAspectRatio="none" aria-hidden="true">
       <defs>
        <linearGradient id={id+"flap"} x1="0" y1="0" x2=".8" y2="1"><stop stopColor={palette[3]}/><stop offset=".38" stopColor={palette[0]}/><stop offset="1" stopColor={palette[1]}/></linearGradient>
        <clipPath id={id+"clip"}><path d="M0 0 H600 L326 222 Q300 247 274 222Z"/></clipPath>
       </defs>
       <path d="M0 0 H600 L326 222 Q300 247 274 222Z" fill={`url(#${id}flap)`} stroke={palette[2]} strokeWidth="1.5"/>
       <g clipPath={`url(#${id}clip)`}>
        <image href={silk?"/images/floral-emboss-wine.png":"/images/floral-emboss-ivory.png"} x="-20" y="-31" width="350" height="165" preserveAspectRatio="xMidYMid meet" opacity=".95"/>
        <image href={silk?"/images/floral-emboss-wine.png":"/images/floral-emboss-ivory.png"} x="-20" y="-31" width="350" height="165" preserveAspectRatio="xMidYMid meet" opacity=".95" transform="translate(600 0) scale(-1 1)"/>
        <image href={silk?"/images/floral-emboss-wine.png":"/images/floral-emboss-ivory.png"} x="120" y="88" width="360" height="143" opacity=".75"/>
       </g>
       <path d="M9 4 L276 218 Q300 240 324 218 L591 4" stroke={palette[3]} opacity=".55" fill="none"/>
       <path d="M0 0 H600 L326 222 Q300 247 274 222Z" filter={`url(#${id}grain)`} opacity=".07"/>
      </svg>
     </motion.div>
     {floral&&<div className="satin-band" aria-hidden="true"/>}
     <motion.button type="button" className={floral?"wax-seal ribbon-bow":"wax-seal"} onClick={open} aria-label={si?"ආරාධනාව විවෘත කරන්න":"Open invitation"} style={reduce?undefined:{opacity:sealOpacity}}>
      {floral?<Ribbon/>:<Seal initials={w.bride[0]+"&"+w.groom[0]}/>}
     </motion.button>
    </motion.div>
   </div>
   <button type="button" className="envelope-prompt" onClick={open}>
    <span>{si?"විවෘත කිරීමට පහළට යන්න":"Scroll to open"}</span><ChevronDown size={17}/>
   </button>
  </div>
 </section>
}
