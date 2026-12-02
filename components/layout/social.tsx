'use client'
import {useStore} from '@/hooks/use-store'

export function SocialLink({network,compact=false}:{network:'vk'|'max';compact?:boolean}) {
  const {data:{settings}} = useStore()
  const name = network==='vk' ? 'ВКонтакте' : 'MAX'
  let href:string
  try { const url=new URL(settings[network]); if(url.protocol!=='https:')return null; href=url.href } catch {return null}
  return <a className={compact?'social social-compact':'social'} href={href} target="_blank" rel="noopener noreferrer" aria-label={name+' (в новой вкладке)'}>
    <span aria-hidden className={'social-icon social-'+network}/>{!compact && name}
  </a>
}

export function SocialLinks(){return <div className="flex flex-wrap gap-2"><SocialLink network="vk"/><SocialLink network="max"/></div>}
