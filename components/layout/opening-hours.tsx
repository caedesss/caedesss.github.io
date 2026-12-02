'use client'
import {useEffect,useState} from 'react'
import {days,storeHoursStatus,type WeeklyHours} from '@/lib/working-hours'

export function OpeningHours({hours,full=false}:{hours?:WeeklyHours;full?:boolean}){
  const [now,setNow]=useState<Date|null>(null)
  useEffect(()=>{
    if(!hours || !Object.keys(hours).length)return
    let timer:number
    function tick(){
      setNow(new Date())
      timer=window.setTimeout(tick,60000-(Date.now()%60000))
    }
    timer=window.setTimeout(tick,0)
    return ()=>window.clearTimeout(timer)
  },[hours])
  if(!hours || !Object.keys(hours).length)return <>График уточняется</>
  const status=now ? storeHoursStatus(hours,now) : null
  if(!full)return <span className="hours-compact" title={status?.detail}>{status?.label || 'График работы'}</span>
  return <span className="hours-full"><strong>{status?.label || 'График работы'}</strong>
    {status?.detail && <span>{status.detail}</span>}
    <span className="weekly-hours">{days.map(([day,label])=>{
      const slot=hours[day]
      return <span key={day}><span>{label}</span><b>{slot ? slot.opens+'–'+slot.closes : 'Выходной'}</b></span>
    })}</span>
  </span>
}
