"use client"
import {useRef} from "react"
import {motion,useScroll,useTransform,useReducedMotion} from "framer-motion"
import {ChevronDown} from "lucide-react"
import type {Wedding,Party} from "./model"

export default function ExperienceCover({w,party,si,date}:{w:Wedding,party?:Party,si:boolean,date:string}){
 const ref=useRef<HTMLElement>(null)
 const {scrollYProgress}=useScroll({target:ref,offset:["start start","end start"]})
 const reduce=useReducedMotion()
 const y=useTransform(scrollYProgress,[0,1],["0%","7%"])
 const scale=useTransform(scrollYProgress,[0,1],[1,1.055])
 const fade=useTransform(scrollYProgress,[0,.85],[1,.3])
 const guest=party?(si?(party.nameSi||party.name):party.name):(si?"නෑදෑ හිතමිතුරනි":"Family & Friends")
 const bride=si?w.brideSi:w.bride, groom=si?w.groomSi:w.groom
 const art=w.theme==="film"?"ivory":w.theme==="silk"?"royal":"lotus"
 return <section ref={ref} className={`iv-cover iv-${art}`} aria-label={si?"විවාහ ආරාධනාව":"Wedding invitation"}>
  <motion.div className="iv-cover-art" aria-hidden="true" style={reduce?undefined:{y,scale}}>
   <img src={`/stationery/${art}.webp`} alt="" fetchPriority="high"/>
   {art==="royal"&&<div className="iv-art-monogram">{w.bride[0]}<i>&</i>{w.groom[0]}</div>}
  </motion.div>
  <motion.div className="iv-cover-copy" style={reduce?undefined:{opacity:fade}}>
   <p className="iv-family">{si?w.parentsSi:w.parents}</p>
   <h1><span>{bride}</span><i> & </i><span>{groom}</span></h1>
   <p className="iv-phrase">{si?"අපගේ විවාහ මංගල්‍යයට ඔබට ඇරයුම්":"Invite you to celebrate their wedding"}</p>
   <div className="iv-cover-date"><strong>{date}</strong><span>{si?w.venueSi:w.venue}</span></div>
  </motion.div>
  <p className="iv-mobile-greeting">{si?"ආදරණීය ":"Dear "}{guest}</p>
  <p className="iv-desktop-greeting">{si?"ආදරණීය ":"Dear "}{guest}</p>
  <a href="#welcome" className="iv-scroll"><span>{si?"පහළට යන්න":"Scroll to explore"}</span><ChevronDown size={17}/></a>
 </section>
}
