'use client'
import {Share2} from 'lucide-react'
import {useState} from 'react'
import {Button,Input,Modal} from '@/components/ui'
import {useFeedback} from '@/components/layout/feedback'
import {copyText} from '@/lib/clipboard'

export function ShareProduct({name,productPath}:{name:string;productPath:string}){
  const notify=useFeedback()
  const [manualLink,setManualLink]=useState('')
  async function share(){
    const url=new URL(productPath,window.location.origin).href
    if(navigator.share){
      try{await navigator.share({title:name,url});return}
      catch(error){if(error instanceof DOMException && error.name==='AbortError')return}
    }
    if(await copyText(url))notify('Ссылка на товар скопирована')
    else setManualLink(url)
  }
  return <><Button variant="ghost" onClick={()=>void share()}><Share2 size={17}/> Поделиться</Button>
    {manualLink && <Modal title="Ссылка на товар" onClose={()=>setManualLink('')}>
      <Input aria-label="Ссылка на товар" readOnly value={manualLink} onFocus={event=>event.currentTarget.select()} autoFocus/>
    </Modal>}
  </>
}
