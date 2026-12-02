'use client'
import {ArrowUp} from 'lucide-react'
import {useEffect,useState} from 'react'
import {IconButton} from '@/components/ui'

export function BackToTop(){
  const [visible,setVisible]=useState(false)
  const [focused,setFocused]=useState(false)
  useEffect(()=>{
    const update=()=>setVisible(window.scrollY>=600)
    window.addEventListener('scroll',update,{passive:true})
    update()
    return ()=>window.removeEventListener('scroll',update)
  },[])
  return <IconButton className="back-to-top" data-visible={visible||focused} tabIndex={visible||focused ? 0 : -1}
    aria-hidden={!(visible||focused)} aria-label="Наверх" title="Наверх" onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)} onClick={()=>{
      document.getElementById('page-top')?.focus({preventScroll:true})
      window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
    }}><ArrowUp size={21} aria-hidden/></IconButton>
}
