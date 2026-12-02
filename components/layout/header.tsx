/* eslint-disable @next/next/no-img-element -- Local SVG brand artwork. */
'use client'
import Link from 'next/link'
import {usePathname} from 'next/navigation'
import {useEffect,useRef,useState} from 'react'
import {ArrowUpRight,ChevronDown,Clock3,Grid2X2,Heart,Home,MapPin,MessageCircle} from 'lucide-react'
import {nav} from '@/config/store'
import {useStore} from '@/hooks/use-store'
import {categoryPath} from '@/lib/catalog'
import {Button,Container} from '@/components/ui'
import {SearchInput} from '@/components/catalog/search-input'
import {SocialLink} from './social'
import {OpeningHours} from './opening-hours'

export function Logo({white=false}:{white?:boolean}) {
  const {data:{settings}}=useStore()
  return <Link href="/" className={'logo '+(white?'logo-white':'')} aria-label={settings.name+' — главная'}>
    <img src={white?'/brand-mark-white.svg':'/brand-mark.svg'} width="52" height="52" alt=""/>
    <span><strong className={settings.name.length>18?'logo-long-name':undefined}>{settings.name}</strong><small>Товары для дома</small></span>
  </Link>
}

export function Header(){
  const {data:{settings,categories,products},favorites}=useStore()
  const count=products.filter(p=>p.isPublished&&favorites.includes(p.id)).length
  const [catalog,setCatalog]=useState(false)
  const wrapper=useRef<HTMLDivElement>(null)
  const catalogButton=useRef<HTMLButtonElement>(null)
  const pathname=usePathname().replace(/\/$/,'') || '/'
  const catalogPage=['/catalog','/new','/search'].includes(pathname)
  const catalogActive=catalogPage||pathname.startsWith('/product/')
  useEffect(()=>{
    const viewport=window.visualViewport
    const coarse=window.matchMedia('(pointer: coarse)')
    const root=document.documentElement
    if(!viewport)return
    function update(){
      const field=document.activeElement
      const writing=field instanceof HTMLElement && field.matches('input:not([type=range]):not([type=radio]):not([type=checkbox]),textarea,[contenteditable=true]')
      root.toggleAttribute('data-soft-keyboard',coarse.matches && writing && root.clientHeight-(viewport?.height ?? root.clientHeight)>120 && viewport?.scale===1)
    }
    viewport.addEventListener('resize',update)
    document.addEventListener('focusin',update)
    document.addEventListener('focusout',update)
    return ()=>{
      viewport.removeEventListener('resize',update)
      document.removeEventListener('focusin',update)
      document.removeEventListener('focusout',update)
      root.removeAttribute('data-soft-keyboard')
    }
  },[])
  useEffect(()=>{
    function closeOutside(event:PointerEvent){if(event.target instanceof Node && !wrapper.current?.contains(event.target))setCatalog(false)}
    function escape(event:KeyboardEvent){if(event.key==='Escape' && catalog){setCatalog(false);catalogButton.current?.focus()}}
    document.addEventListener('pointerdown',closeOutside);document.addEventListener('keydown',escape)
    return ()=>{document.removeEventListener('pointerdown',closeOutside);document.removeEventListener('keydown',escape)}
  },[catalog])
  const roots=categories.filter(c=>!c.parentId)
  return <>
    <a className="skip" href="#content">Перейти к содержимому</a>
    <header className="site-header" data-inline-search={catalogPage}>
      <div className="utility"><Container className="utility-inner">
        <span><MapPin size={15}/>{settings.city}, {settings.address}</span>
        <Link href="/contacts">Как добраться <ArrowUpRight size={13}/></Link>
        <span className="utility-hours"><Clock3 size={15}/> <OpeningHours hours={settings.weeklyHours}/></span>
        <div className="utility-social"><SocialLink network="vk" compact/><SocialLink network="max" compact/></div>
      </Container></div>
      <Container className="header-main">
        <Logo/>
        <div ref={wrapper} className="catalog-wrapper" onBlur={event=>{if(event.relatedTarget && !event.currentTarget.contains(event.relatedTarget))setCatalog(false)}}>
          <button ref={catalogButton} className="button button-primary header-catalog" aria-expanded={catalog} aria-controls="header-categories" onClick={()=>setCatalog(value=>!value)}>
            <Grid2X2 size={18}/> Каталог <ChevronDown className="catalog-chevron" size={15}/>
          </button>
          <div id="header-categories" className="catalog-menu" data-open={catalog} inert={!catalog}><Link className="text-link" href="/catalog" onClick={()=>setCatalog(false)}>Весь каталог <ArrowUpRight size={16}/></Link><div className="catalog-menu-grid">{roots.map(category=><div key={category.id}><Link href={categoryPath(category)} onClick={()=>setCatalog(false)}>{category.name}</Link>{categories.filter(child=>child.parentId===category.id).map(child=><Link className="child-link" key={child.id} href={categoryPath(child)} onClick={()=>setCatalog(false)}>{child.name}</Link>)}</div>)}</div></div>
        </div>
        <SearchInput/>
        {settings.demo && <span className="demo-label mobile-demo" title="Демо-версия"><i/> Демо</span>}
        <Link className="icon-button header-heart" aria-label={'Избранное, товаров: '+count} href="/favorites"><Heart size={23}/>{count>0 && <span className="favorite-count" key={count}>{count}</span>}</Link>
        <Button href="/contacts" className="header-contact" variant="outline"><MessageCircle size={17}/> Связаться</Button>
      </Container>
      <nav id="main-nav" aria-label="Основная навигация" className="main-nav"><Container className="nav-inner">
        {nav.map(([title,url])=><Link key={url} href={url} aria-current={pathname===url?'page':undefined} onClick={()=>setCatalog(false)}>{title}</Link>)}
        {settings.demo && <span className="demo-label"><i/> Демо-версия</span>}
      </Container></nav>
    </header>
    <nav className="mobile-nav" aria-label="Быстрая навигация">
      <Link href="/" aria-current={pathname==='/'?'page':undefined}><Home/>Главная</Link>
      <Link href="/catalog" aria-current={catalogActive?'page':undefined}><Grid2X2/>Каталог</Link>
      <Link href="/favorites" aria-current={pathname==='/favorites'?'page':undefined}><Heart/>Избранное{count>0 && <span className="favorite-count">{count}</span>}</Link>
      <Link href="/contacts" aria-current={pathname==='/contacts'?'page':undefined}><MapPin/>Контакты</Link>
    </nav>
  </>
}
