"use client"
import {useId,useRef} from "react"
import {motion,useScroll,useTransform,useReducedMotion} from "framer-motion"
import {Volume2,VolumeX,ChevronDown} from "lucide-react"
import type {Wedding,Party} from "./model"

function Blossom({x,y,scale=1,turn=0,gold=false,rose=false}:{x:number,y:number,scale?:number,turn?:number,gold?:boolean,rose?:boolean}){
 return <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${scale})`}>
  {Array.from({length:5},(_,i)=><g key={i} transform={`rotate(${i*72})`}>
   <path d="M0 2 C-8 -5 -17 -14 -11 -23 C-6 -30 5 -29 11 -24 C19 -16 10 -5 0 2Z" fill={gold?"#541e2b":rose?"#d7a6a0":"#f6e6be"} stroke={gold?"#c5a166":"#a28b62"} strokeWidth="1"/>
   <path d="M0 0 Q-8 -13 -5 -23 M1 -1 Q4 -13 6 -22 M0 -2 Q-2 -13 0 -25" fill="none" stroke={gold?"#d5b77b":"#b49b71"} strokeWidth=".65"/>
  </g>)}
  <circle r="5" fill={gold?"#d2ad6e":"#b58b3e"}/>
  {Array.from({length:7},(_,i)=><circle key={i} cx={3.8*Math.cos(i*2*Math.PI/7)} cy={3.8*Math.sin(i*2*Math.PI/7)} r="1" fill="#f3d797"/>)}
 </g>
}
function Leaf({x,y,angle,scale=1,gold=false}:{x:number,y:number,angle:number,scale?:number,gold?:boolean}){
 return <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
  <path d="M0 0 C-12 -10 -15 -25 0 -42 C13 -25 14 -11 0 0Z" fill={gold?"#672a35":"#899778"} stroke={gold?"#c9a96d":"#596b51"} strokeWidth="1"/>
  <path d="M0 0 Q-2 -20 0 -40 M0 -9 L-9 -19 M0 -17 L-8 -27 M0 -24 L-5 -33 M0 -11 L9 -21 M0 -20 L7 -29" fill="none" stroke={gold?"#c9a96d":"#58694e"} strokeWidth=".8"/>
 </g>
}
function Spray({gold=false}:{gold?:boolean}){
 const branches=[
  [[12,12],[65,44],[122,66],[190,88],[260,109],[332,139]],
  [[12,12],[37,65],[54,119],[77,181],[105,236],[139,290]],
  [[20,19],[76,33],[139,27],[199,15],[260,17]],
  [[19,22],[29,84],[20,149],[20,206]]
 ]
 return <svg viewBox="0 0 350 310" fill="none" aria-hidden="true" className="cover-spray">
  {branches.map((pts,b)=><g key={b}>
   <polyline points={pts.map(p=>p.join(",")).join(" ")} stroke={gold?"#c9a96d":"#758063"} strokeWidth="1.7"/>
   {pts.slice(1).map(([x,y],i)=><g key={i}>
    <Leaf x={x} y={y} angle={b===1?145:35} scale={.7+(i%2)*.18} gold={gold}/>
    <Leaf x={x-7} y={y-4} angle={b===1?215:-35} scale={.6+(i%3)*.13} gold={gold}/>
   </g>)}
  </g>)}
  <Blossom x={49} y={45} scale={1.25} turn={14} gold={gold}/>
  <Blossom x={94} y={74} scale={.86} turn={38} gold={gold} rose/>
  <Blossom x={46} y={116} scale={.78} turn={8} gold={gold}/>
  <Blossom x={176} y={84} scale={.62} turn={30} gold={gold}/>
  <Blossom x={73} y={177} scale={.55} gold={gold} rose/>
 </svg>
}
function SilkFrame(){
 const id=useId().replace(/:/g,"")
 return <><svg className="silk-art silk-art-desktop" viewBox="0 0 1000 720" preserveAspectRatio="none" aria-hidden="true">
  <defs>
   <pattern id={id+"braid"} width="18" height="18" patternUnits="userSpaceOnUse">
    <path d="M0 9 L9 0 18 9 9 18Z M4 9 L9 4 14 9 9 14Z" fill="none" stroke="#c2a16a" strokeWidth=".8"/>
   </pattern>
  </defs>
  <rect x="12" y="12" width="976" height="696" rx="2" fill="none" stroke="#c7a86e" strokeWidth="1.4"/>
  <rect x="19" y="19" width="962" height="682" fill="none" stroke={`url(#${id}braid)`} strokeWidth="10"/>
  <rect x="27" y="27" width="946" height="666" fill="none" stroke="#b3935c" strokeWidth="1"/>
  <path d="M259 650 V295 C259 164 351 106 427 91 Q477 79 500 49 Q523 79 573 91 C649 106 741 164 741 295 V650Z" fill="none" stroke="#c9a76b" strokeWidth="1.5"/>
  <path d="M267 642 V298 C267 172 355 114 429 99 Q479 86 500 60 Q521 86 571 99 C645 114 733 172 733 298 V642Z" fill="none" stroke="#a88751" strokeWidth="1"/>
  <path d="M285 621 H715 M305 630 H695" stroke="#b3935c" strokeWidth="1" fill="none"/>
  {Array.from({length:13},(_,i)=><g key={i} transform={`translate(${300+i*33.3} 638)`}><path d="M0 0 q8 -9 16 0 q-8 9 -16 0Z" fill="none" stroke="#b3935c" strokeWidth=".8"/></g>)}
 </svg>
 <svg className="silk-art silk-art-mobile" viewBox="0 0 400 800" preserveAspectRatio="none" aria-hidden="true">
  <rect x="8" y="8" width="384" height="784" fill="none" stroke="#c7a86e" strokeWidth="1.2"/>
  <rect x="13" y="13" width="374" height="774" fill="none" stroke="#b3935c" strokeWidth=".8"/>
  <path d="M35 708 V307 C35 198 104 153 153 135 Q187 122 200 96 Q213 122 247 135 C296 153 365 198 365 307 V708Z" fill="none" stroke="#c9a76b" strokeWidth="1.5"/>
  <path d="M41 702 V307 C41 205 108 160 155 142 Q187 132 200 106 Q213 132 245 142 C292 160 359 205 359 307 V702Z" fill="none" stroke="#a88751" strokeWidth="1"/>
  <path d="M56 683 H344 M65 691 H335" stroke="#b3935c" fill="none"/>
 </svg></>
}
function Paisley(){
 return <svg viewBox="0 0 220 330" className="paisley-art" aria-hidden="true" fill="none">
  <g stroke="currentColor" strokeWidth="1.3">
   <path d="M110 313 C32 288 13 222 36 164 C58 111 134 92 143 26 C172 54 191 100 183 145 C176 187 144 206 126 233 C105 267 110 288 110 313Z"/>
   <path d="M104 298 C45 270 28 217 48 169 C70 118 134 101 147 42 C169 72 180 108 172 143 C164 181 133 203 115 231 C99 257 98 279 104 298Z"/>
   <path d="M94 274 C51 244 47 205 63 176 C81 143 128 123 149 70 C159 106 151 135 129 161 C105 190 79 218 94 274Z"/>
   <path d="M87 255 C62 227 63 200 80 179 C100 155 131 138 143 103 C141 135 118 154 101 179 C86 201 78 228 87 255Z"/>
   <path d="M91 232 C81 200 110 179 123 155 M107 300 C104 268 118 237 141 211"/>
   {Array.from({length:12},(_,i)=>{
    const y=177+i*8, x=52-Math.sin(i/11*Math.PI)*10+i*.8
    return <path key={i} d={`M${x} ${y} q12 -3 17 8 q-11 -1 -17 -8Z`}/>
   })}
   {Array.from({length:10},(_,i)=>{
    const y=113+i*9, x=169-Math.max(0,i-3)*4
    return <circle key={i} cx={x} cy={y} r="2.1"/>
   })}
   <path d="M32 278 Q13 263 12 235 M37 287 Q10 278 6 263 M133 268 Q155 247 169 221 M131 277 Q158 267 176 244"/>
   <path d="M12 235 q-8 11 4 18 q3 -11 -4 -18Z M6 263 q3 14 17 15 q-5 -12 -17 -15Z M169 221 q-15 4 -16 20 q14 -7 16 -20Z M176 244 q-15 0 -22 15 q15 -2 22 -15Z"/>
  </g>
 </svg>
}
function Monogram({a,b}:{a:string,b:string}){
 return <div className="cover-monogram" aria-hidden="true">
  <svg viewBox="0 0 120 100" fill="none">
   <path d="M60 5 C72 14 90 14 96 18 V49 C96 70 78 83 60 93 C42 83 24 70 24 49 V18 C30 14 48 14 60 5Z" stroke="currentColor" strokeWidth="1.3"/>
   <path d="M60 10 C72 18 85 18 91 22 V49 C91 67 75 79 60 87 C45 79 29 67 29 49 V22 C35 18 48 18 60 10Z" stroke="currentColor" strokeWidth=".7"/>
   <path d="M23 65 Q6 47 15 30 M97 65 Q114 47 105 30 M19 49 Q6 47 8 39 M101 49 Q114 47 112 39 M20 57 Q8 58 5 48 M100 57 Q112 58 115 48" stroke="currentColor"/>
  </svg>
  <span>{a}<i>&</i>{b}</span>
 </div>
}
export default function InvitationCover({w,party,si,setSi,sound,toggleSound,date}:{w:Wedding,party?:Party,si:boolean,setSi:(v:boolean)=>void,sound:boolean,toggleSound:()=>void,date:string}){
 const ref=useRef<HTMLDivElement>(null)
 const {scrollYProgress}=useScroll({target:ref,offset:["start start","end start"]})
 const reduce=useReducedMotion()
 const scale=useTransform(scrollYProgress,[0,1],[1,.94])
 const opacity=useTransform(scrollYProgress,[0,.75,1],[1,1,.65])
 const artY=useTransform(scrollYProgress,[0,1],[0,42])
 const bride=si?w.brideSi:w.bride, groom=si?w.groomSi:w.groom
 const guest=si?party?.nameSi:party?.name
 return <div ref={ref} className="cover-scroll">
  <div className="cover-sticky">
   <motion.header className={"invitation-cover cover-"+w.theme} style={reduce?undefined:{scale,opacity}}>
    <div className="cover-grain" aria-hidden="true"/>
    {w.theme==="film"?<>
     <div className="film-photo"><motion.img src={w.portrait||"/images/film-couple-golden.webp"} alt="Wedding portrait of the couple" style={reduce?undefined:{y:artY}}/></div>
     <div className="film-rule" aria-hidden="true"/>
     <div className="film-corner top" aria-hidden="true"/><div className="film-corner bottom" aria-hidden="true"/>
    </>:w.theme==="silk"?<>
     <SilkFrame/><div className="silk-paisley left"><Paisley/></div><div className="silk-paisley right"><Paisley/></div>
     <div className="cover-flora silk-flora tl"><Spray gold/></div><div className="cover-flora silk-flora tr"><Spray gold/></div>
     <div className="cover-flora silk-flora bl"><Spray gold/></div><div className="cover-flora silk-flora br"><Spray gold/></div>
    </>:<>
     <div className="botanical-rule" aria-hidden="true"/>
     <motion.div className="cover-flora botanical-flora tl" style={reduce?undefined:{y:artY}}><img src="/images/ceylon-botanical-detail.webp" alt=""/></motion.div>
     <div className="cover-flora botanical-flora br"><img src="/images/ceylon-botanical-detail.webp" alt=""/></div>
     
    </>}
    <div className="cover-controls">
     <button onClick={toggleSound} aria-label={sound?"Mute sound":"Play sound"}>{sound?<Volume2 size={17}/>:<VolumeX size={17}/>}</button>
     <button onClick={()=>setSi(!si)}>{si?"EN":"සිංහල"}</button>
    </div>
    <div className="cover-content">
     {w.theme==="silk"&&<Monogram a={w.bride[0]} b={w.groom[0]}/>}
     <p className="cover-intro">{guest?(si?`ආදරණීය ${guest}`:`Dear ${guest},`):(si?"විවාහ මංගල්‍යයට ඇරයුම්":"Together with their families")}</p>
     <h1 className="cover-names"><span>{bride}</span><i>&</i><span>{groom}</span></h1>
     <div className="cover-divider" aria-hidden="true"><span/>◇<span/></div>
     <p className="cover-invite">{si?"ඔබට සෙනෙහසින් ඇරයුම් කරමු":"request the pleasure of your company"}</p>
     <p className="cover-date">{date}</p>
     <p className="cover-venue">{si?w.venueSi:w.venue}</p>
    </div>
    <a className="cover-scroll-link" href="#story"><span>{si?"පහළට":"Scroll to unfold"}</span><ChevronDown size={15}/></a>
   </motion.header>
  </div>
 </div>
}
