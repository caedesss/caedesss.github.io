/* eslint-disable @next/next/no-img-element -- Local SVG and browser-stored images use native loading. */
'use client'
import Link from 'next/link'
import {ArrowRight,Inbox,X} from 'lucide-react'
import {useEffect,useId,useRef,type ButtonHTMLAttributes,type ImgHTMLAttributes,type InputHTMLAttributes,type ReactNode} from 'react'

export function Container({children,className=''}:{children:ReactNode;className?:string}) {
  return <div className={'container-wrap '+className}>{children}</div>
}
type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {href?:string;variant?:'primary'|'outline'|'ghost';children:ReactNode}
export function Button({href,variant='primary',className='',children,...props}:ButtonProps) {
  const style = 'button button-'+variant+' '+className
  return href ? <Link className={style} href={href}>{children}</Link> : <button type="button" className={style} {...props}>{children}</button>
}
export function IconButton({className='',...props}:ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" className={'icon-button '+className} {...props}/>
}
export function Input({className='',...props}:InputHTMLAttributes<HTMLInputElement>) {
  return <input className={'input '+className} {...props}/>
}
export function SectionHeading({title,action,href,children}:{title:string;action?:string;href?:string;children?:ReactNode}) {
  return <div className="section-heading"><div><h2>{title}</h2>{children && <p>{children}</p>}</div>{href && <Link className="text-link" href={href}>{action}<ArrowRight className="action-arrow" size={17}/></Link>}</div>
}
export function Badge({children}:{children:ReactNode}) {return <span className="badge">{children}</span>}
export function EmptyState({title,children,action,brand=false}:{title:string;children?:ReactNode;action?:ReactNode;brand?:boolean}) {
  return <div className="empty">{brand ? <span className="empty-brand"><Picture src="/brand-mark.svg" width="48" height="48" alt=""/></span> : <Inbox aria-hidden size={34}/>}<h2>{title}</h2>{children && <p>{children}</p>}{action}</div>
}
export function Modal({title,onClose,children,className=''}:{title:string;onClose:()=>void;children:ReactNode;className?:string}) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  useEffect(()=>{
    const dialog=ref.current
    const opener=document.activeElement
    dialog?.showModal()
    return ()=>{
      dialog?.close()
      queueMicrotask(()=>{
        if(opener instanceof HTMLElement && opener.isConnected && document.activeElement===document.body)
          opener.focus({preventScroll:true})
      })
    }
  },[])
  return <dialog ref={ref} aria-labelledby={titleId} className={'modal '+className} onCancel={event=>{event.preventDefault();onClose()}} onClick={event=>{if(event.target===event.currentTarget)onClose()}}>
    <div className="modal-content"><div className="modal-head"><h2 id={titleId}>{title}</h2><IconButton aria-label="Закрыть" onClick={onClose}><X size={21}/></IconButton></div>{children}</div>
  </dialog>
}
export function Picture({alt='',fallback='/illustrations/shapes.svg',...props}:ImgHTMLAttributes<HTMLImageElement> & {fallback?:string}) {
  return <img loading="lazy" decoding="async" alt={alt} {...props} onError={event=>{
    const img=event.currentTarget
    if(img.getAttribute('src')!==fallback){img.dataset.fallback='true';img.src=fallback}
  }}/>
}
