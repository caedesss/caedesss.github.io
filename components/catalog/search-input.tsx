'use client'
import Link from 'next/link'
import {useRouter} from 'next/navigation'
import {ArrowUpRight,Search} from 'lucide-react'
import {useEffect,useId,useState} from 'react'
import {useStore} from '@/hooks/use-store'
import {matchesProduct,productPath} from '@/lib/catalog'
import {IconButton,Input} from '@/components/ui'

export function SearchInput() {
  const id=useId(), router=useRouter()
  const {data:{products,categories},ready}=useStore()
  const [query,setQuery]=useState('')
  const [debounced,setDebounced]=useState('')
  const [open,setOpen]=useState(false)
  const [active,setActive]=useState(-1)
  useEffect(()=>{const timer=setTimeout(()=>setDebounced(query.trim()),220);return ()=>clearTimeout(timer)},[query])
  const suggestions=ready && debounced ? products.filter(p=>p.isPublished && matchesProduct(p,debounced,categories)).slice(0,5) : []
  const visible=ready && open && debounced.length>0 && query.trim()===debounced
  const result='/search?q='+encodeURIComponent(query.trim())

  return <form role="search" className="header-search" onSubmit={event=>{
    event.preventDefault()
    if(!query.trim())return
    router.push(visible && suggestions[active] ? productPath(suggestions[active]) : result)
    setOpen(false)
    if(window.matchMedia('(pointer: coarse)').matches)event.currentTarget.querySelector('input')?.blur()
  }} onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget))setOpen(false)}}>
    <Search size={20} aria-hidden/>
    <Input id="site-search" aria-label="Поиск товаров" role="combobox" aria-expanded={visible} aria-controls={id} aria-autocomplete="list" aria-activedescendant={visible && suggestions[active]?id+'-'+active:undefined}
      placeholder="Название или артикул" enterKeyHint="search" value={query} autoComplete="off" onFocus={()=>setOpen(true)} onChange={event=>{setQuery(event.target.value);setOpen(true);setActive(-1)}}
      onKeyDown={event=>{
        if(event.key==='Escape'){setOpen(false);setActive(-1)}
        if(visible && (event.key==='ArrowDown'||event.key==='ArrowUp')) {
          event.preventDefault()
          setActive(index=>event.key==='ArrowDown'?Math.min(index+1,suggestions.length-1):Math.max(index-1,-1))
        }
      }}/>
    <IconButton type="submit" className="search-submit" aria-label="Найти"><ArrowUpRight size={19}/></IconButton>
    {visible && <div className="search-popover"><ul id={id} role="listbox" aria-label="Подсказки">
      {suggestions.map((p,index)=><li key={p.id} id={id+'-'+index} role="option" aria-selected={index===active}><Link className={index===active?'selected':''} href={productPath(p)} onClick={()=>setOpen(false)}>{p.name}<small>{p.sku}</small></Link></li>)}
      {!suggestions.length && <li role="option" aria-selected="false">Товары не найдены</li>}
    </ul><Link href={result} className="text-link" onClick={()=>setOpen(false)}>Все результаты <ArrowUpRight size={16}/></Link></div>}
  </form>
}
