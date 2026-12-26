"use client"
import {useEffect,useState} from "react"

export default function WeddingCountdown({date,start,si}:{date:string,start:string,si:boolean}){
 const [remaining,setRemaining]=useState<number|null>(null)
 useEffect(()=>{
  const target=new Date(`${date}T${start}:00+05:30`).getTime()
  const update=()=>setRemaining(Math.max(0,Math.floor((target-Date.now())/1000)))
  update()
  const timer=window.setInterval(update,1000)
  return ()=>window.clearInterval(timer)
 },[date,start])
 const seconds=remaining??0
 const values=[Math.floor(seconds/86400),Math.floor(seconds/3600)%24,Math.floor(seconds/60)%60,seconds%60]
 const labels=si?["දින","පැය","මිනිත්තු","තත්පර"]:["Days","Hours","Minutes","Seconds"]
 return <div className="iv-countdown" aria-label={si?"දින ගණන":"Wedding countdown"}>
  {values.map((v,i)=><div key={labels[i]}><strong>{remaining===null?"··":String(v).padStart(2,"0")}</strong><span>{labels[i]}</span></div>)}
 </div>
}
