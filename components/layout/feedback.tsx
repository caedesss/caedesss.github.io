'use client'
import {Check,Info} from 'lucide-react'
import {createContext,useCallback,useContext,useEffect,useRef,useState,type ReactNode} from 'react'

type Feedback = (message:string, tone?:'success'|'info')=>void
const FeedbackContext=createContext<Feedback>(()=>{})

export function FeedbackProvider({children}:{children:ReactNode}){
  const [notice,setNotice]=useState<{message:string;tone:'success'|'info';id:number}|null>(null)
  const timer=useRef<number>(0)
  const sequence=useRef(0)
  const notify=useCallback<Feedback>((message,tone='success')=>{
    window.clearTimeout(timer.current)
    setNotice({message,tone,id:++sequence.current})
    timer.current=window.setTimeout(()=>setNotice(null),3400)
  },[])
  useEffect(()=>()=>window.clearTimeout(timer.current),[])
  return <FeedbackContext.Provider value={notify}>{children}
    <div className="feedback-region" role="status" aria-atomic="true">
      {notice && <span className="feedback" key={notice.id}>{notice.tone==='success'?<Check size={18}/>:<Info size={18}/>} {notice.message}</span>}
    </div>
  </FeedbackContext.Provider>
}
export function useFeedback(){return useContext(FeedbackContext)}
