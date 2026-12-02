'use client'
import {ChevronDown,LayoutGrid} from 'lucide-react'
import {useId,useState,type CSSProperties,type ReactNode} from 'react'
import {Button,IconButton,Input,Picture} from '@/components/ui'
import {findCategory,money} from '@/lib/catalog'
import {filterParams,priceError,productCount,type Filters} from '@/lib/catalog-filters'
import type {Category} from '@/types/store'

function CategoryPicker({categories,value,onChange}:{categories:Category[];value:string;onChange:(value:string)=>void}){
  const selected=findCategory(categories,value)
  const [expanded,setExpanded]=useState<string[]>(selected ? [selected.parentId || selected.id] : [])
  const group=useId()
  const roots=categories.filter(category=>!category.parentId)
  function option(id:string,label:string,icon?:ReactNode,select?:()=>void){
    return <label className="category-option">
      <input type="radio" name={group} checked={value===id} onChange={()=>{onChange(id);select?.()}}/>
      <span>{icon}{label}</span>
    </label>
  }
  return <fieldset><legend>Категории</legend>
    <div className="category-options">
      {option('','Все категории',<LayoutGrid size={17} aria-hidden/>)}
      {roots.map(category=>{
        const children=categories.filter(child=>child.parentId===category.id)
        const open=expanded.includes(category.id)
        const id=group+'-'+category.id
        return <div key={category.id} className="category-group">
          <div className="category-option-row">
            {option(category.id,category.name,<Picture src={'/illustrations/'+category.icon+'.svg'} width="22" height="22" alt=""/>,()=>{
              if(!open && children.length)setExpanded(current=>[...current,category.id])
            })}
            {children.length>0 && <IconButton className="category-toggle" aria-label={(open?'Свернуть ':'Раскрыть ')+category.name}
              aria-expanded={open} aria-controls={id} onClick={()=>setExpanded(current=>open ? current.filter(item=>item!==category.id) : [...current,category.id])}><ChevronDown size={16}/></IconButton>}
          </div>
          {children.length>0 && <div id={id} className="subcategories" hidden={!open}>
            {children.map(child=><div key={child.id}>{option(child.id,child.name)}</div>)}
          </div>}
        </div>
      })}
    </div>
  </fieldset>
}

function PriceRange({value,bounds,setPrice,error}:{value:Filters;bounds:{min:number;max:number};setPrice:(key:'min'|'max',value:string)=>void;error:string}){
  const errorId=useId()
  const clamp=(price:string,fallback:number)=>price && Number.isFinite(Number(price)) ? Math.min(bounds.max,Math.max(bounds.min,Number(price))) : fallback
  const to=clamp(value.max,bounds.max)
  const from=Math.min(clamp(value.min,bounds.min),to)
  const percent=(price:number)=>100*(price-bounds.min)/(bounds.max-bounds.min || 1)+'%'
  const track={'--price-from':percent(from),'--price-to':percent(to)} as CSSProperties
  return <fieldset>
    <legend>Цена, ₽</legend>
    {bounds.min<bounds.max && <div className="price-slider" style={track} data-overlap={from===to && to===bounds.max?'end':undefined} onPointerDown={event=>{
      if(event.target instanceof HTMLInputElement)return
      const rectangle=event.currentTarget.firstElementChild?.getBoundingClientRect()
      if(!rectangle?.width)return
      const progress=Math.max(0,Math.min(1,(event.clientX-rectangle.left)/rectangle.width))
      const price=Math.round((bounds.min+(bounds.max-bounds.min)*progress)*100)/100
      if(price<(from+to)/2)setPrice('min',String(Math.min(price,to)))
      else setPrice('max',String(Math.max(price,from)))
    }}>
      <div className="price-track" aria-hidden="true"><span/></div>
      <input type="range" min={bounds.min} max={bounds.max} step=".01" value={from} aria-label="Минимальная цена, ползунок" aria-valuetext={money(from)}
        onChange={event=>setPrice('min',String(Math.min(Number(event.target.value),to)))}/>
      <input type="range" min={bounds.min} max={bounds.max} step=".01" value={to} aria-label="Максимальная цена, ползунок" aria-valuetext={money(to)}
        onChange={event=>setPrice('max',String(Math.max(Number(event.target.value),from)))}/>
    </div>}
    <div className="price-inputs">
      <label>От<Input type="number" inputMode="decimal" min="0" step=".01" aria-label="Цена от" placeholder={String(bounds.min)}
        value={value.min} onChange={event=>setPrice('min',event.target.value)} aria-invalid={Boolean(error)} aria-describedby={error?errorId:undefined}/></label>
      <label>До<Input type="number" inputMode="decimal" min="0" step=".01" aria-label="Цена до" placeholder={String(bounds.max)}
        value={value.max} onChange={event=>setPrice('max',event.target.value)} aria-invalid={Boolean(error)} aria-describedby={error?errorId:undefined}/></label>
    </div>
    {error && <p className="filter-error" id={errorId} role="status">{error}</p>}
  </fieldset>
}

export function SortSelect({value,latest,onChange}:{value:string;latest:boolean;onChange:(value:string)=>void}){
  return <label className="catalog-sort">
    <span className="sr-only">Сортировка</span>
    <select className="input" value={value} onChange={event=>onChange(event.target.value)}>
      <option value="">{latest?'Сначала новые':'По умолчанию'}</option>
      <option value="price-asc">Сначала дешевле</option>
      <option value="price-desc">Сначала дороже</option>
      <option value="name">По названию</option>
      {!latest && <option value="new">Сначала новые</option>}
    </select><ChevronDown size={16} aria-hidden/>
  </label>
}

interface FilterFormProps {
  values:Filters; categories:Category[]; bounds:{min:number;max:number}; latest:boolean; sort:string; mobile?:boolean
  count:(params:URLSearchParams)=>number; onApply:(params:URLSearchParams)=>void; onReset:()=>void
}
export function FilterForm({values,categories,bounds,latest,sort,mobile,count,onApply,onReset}:FilterFormProps){
  const [draft,setDraft]=useState(values)
  const [draftSort,setDraftSort]=useState(sort)
  const error=priceError(draft)
  const next=filterParams(draft)
  const order=mobile?draftSort:sort
  if(order)next.set('sort',order)
  const total=count(next)
  function change<K extends keyof Filters>(key:K,value:Filters[K]){
    setDraft(previous=>({...previous,[key]:value}))
  }
  return <form className="filters catalog-filters" noValidate onSubmit={event=>{event.preventDefault();if(!error)onApply(next)}}>
    <div className="catalog-filter-body">
      {!mobile && <h2>Фильтры</h2>}
      {mobile && <fieldset><legend>Сортировка</legend><SortSelect value={draftSort} latest={latest} onChange={setDraftSort}/></fieldset>}
      {!mobile && <label className="filter-search">Поиск в каталоге
        <Input placeholder="Название или артикул" value={draft.q} onChange={event=>change('q',event.target.value)}/>
      </label>}
      <CategoryPicker categories={categories} value={draft.category} onChange={value=>change('category',value)}/>
      <PriceRange value={draft} bounds={bounds} error={error} setPrice={change}/>
      <fieldset className="filter-checks">
        <legend>Дополнительно</legend>
        {!latest && <label><input type="checkbox" checked={draft.new} onChange={event=>change('new',event.target.checked)}/><span>Только новинки</span></label>}
        <label><input type="checkbox" checked={draft.stock} onChange={event=>change('stock',event.target.checked)}/><span>В наличии</span></label>
      </fieldset>
    </div>
    <div className="filter-actions">
      <span className="sr-only" aria-live="polite">{!error && 'Подходит '+productCount(total)}</span>
      <Button type="submit" disabled={Boolean(error)}>Показать {productCount(total)}</Button>
      <Button variant="ghost" onClick={()=>{setDraft(readEmpty);setDraftSort('');if(!mobile)onReset()}}>Сбросить</Button>
    </div>
  </form>
}

const readEmpty:Filters={q:'',category:'',min:'',max:'',stock:false,new:false}
