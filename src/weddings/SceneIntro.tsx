"use client"
import {useRef} from "react"
import {motion,useScroll,useTransform,useReducedMotion} from "framer-motion"
import {ChevronDown,Volume2,VolumeX} from "lucide-react"
import type {Wedding,Party} from "./model"
import "./scene-intro.css"

export default function SceneIntro({w,party,si,setSi,sound,toggleSound,date}:{w:Wedding,party?:Party,si:boolean,setSi:(v:boolean)=>void,sound:boolean,toggleSound:()=>void,date:string}){
 const ref=useRef<HTMLElement>(null)
 const {scrollYProgress:p}=useScroll({target:ref,offset:["start start","end start"]})
 const reduce=useReducedMotion()
 const left=useTransform(p,[0,.08,.75,1],["0%","0%","-102%","-102%"])
 const right=useTransform(p,[0,.08,.75,1],["0%","0%","102%","102%"])
 const leftTurn=useTransform(p,[0,.12,.75],[0,0,-16])
 const rightTurn=useTransform(p,[0,.12,.75],[0,0,16])
 const plaque=useTransform(p,[0,.12,.38],[1,1,0])
 const artScale=useTransform(p,[0,.8,1],[1,1.045,1.06])
 const artY=useTransform(p,[0,1],["0%","3%"])
 const bloom=useTransform(p,[0,.8],[.75,1.08])
 const textOpacity=useTransform(p,[0,.35,.7],[1,1,1])
 const bride=si?w.brideSi:w.bride, groom=si?w.groomSi:w.groom
 const guest=party?(si?(party.nameSi||party.name):party.name):(si?"ආදරණීය නෑදෑ හිතමිතුරනි":"Family & Friends")
 function advance(){
  const el=ref.current
  if(el)window.scrollTo({top:el.offsetTop+el.offsetHeight-window.innerHeight,behavior:reduce?"instant":"smooth"})
 }
 return <section ref={ref} className={`scene-intro scene-${w.theme}`} aria-label={si?"විවාහ ආරාධනාව":"Wedding invitation"}>
  <div className="scene-intro-sticky">
   <div className="scene-paper" aria-hidden="true"/>
   <div className="scene-border" aria-hidden="true"/>
   <div className="scene-botanical scene-botanical-left" aria-hidden="true"><img src="/illustrations/jasmine-spray.webp" alt=""/></div>
   <div className="scene-botanical scene-botanical-right" aria-hidden="true"><img src="/illustrations/jasmine-spray.webp" alt=""/></div>
   <div className="scene-tools">
    <button onClick={toggleSound} aria-label={sound?"Mute sound":"Play sound"}>{sound?<Volume2 size={16}/>:<VolumeX size={16}/>}</button>
    <button onClick={()=>setSi(!si)}>{si?"EN":"සිංහල"}</button>
   </div>
   <motion.div className="scene-intro-content" style={reduce?undefined:{opacity:textOpacity}}>
    <div className="scene-title">
     <p className="scene-family">{si?w.parentsSi:w.parents}</p>
     <h1><span>{bride}</span> <i>&</i> <span>{groom}</span></h1>
     <p className="scene-guest">{si?`ආදරණීය ${guest}`:`Dear ${guest},`}</p>
    </div>
    <motion.div className="scene-art" style={reduce?undefined:{scale:artScale,y:artY}} aria-hidden="true">
     {w.theme==="araliya"?<>
      <img className="pond-wash" src="/illustrations/pond-wash.svg" alt=""/>
      <motion.img className="painted-lotus" src="/illustrations/lotus-botanical.webp" alt="" style={reduce?undefined:{scale:bloom}}/>
     </>:<>
      <img className="poruwa-base" src="/illustrations/poruwa.svg" alt=""/>
      <img className="jasmine-garland garland-left" src="/illustrations/jasmine-spray.webp" alt=""/>
      <img className="jasmine-garland garland-right" src="/illustrations/jasmine-spray.webp" alt=""/>
      <img className="jasmine-garland garland-center" src="/illustrations/jasmine-spray.webp" alt=""/>
     </>}
    </motion.div>
    <div className="scene-date">
     <p>{si?"අපගේ විවාහ මංගල්‍යයට ඔබට ඇරයුම්":"Invite you to celebrate their wedding"}</p>
     <strong>{date}</strong>
     <span>{si?w.venueSi:w.venue}</span>
    </div>
   </motion.div>
   {w.theme==="silk"&&<div className="door-overlay">
    <motion.div className="door-half door-left" style={reduce?undefined:{x:left,rotateY:leftTurn}}><img src="/illustrations/carved-doors.svg" alt=""/></motion.div>
    <motion.div className="door-half door-right" style={reduce?undefined:{x:right,rotateY:rightTurn}}><img src="/illustrations/carved-doors.svg" alt=""/></motion.div>
    <motion.div className="door-plaque" style={reduce?undefined:{opacity:plaque}}>
     <p>{si?"විවාහ ආරාධනාව":"Wedding invitation"}</p>
     <strong>{bride} <i>&</i> {groom}</strong>
     <span>{guest}</span>
    </motion.div>
   </div>}
   <button className="scene-advance" onClick={advance}><span>{si?"පහළට යන්න":"Scroll to continue"}</span><ChevronDown size={17}/></button>
  </div>
 </section>
}
