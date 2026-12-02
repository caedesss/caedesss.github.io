'use client'
import Link from 'next/link'
import {useRouter,useSearchParams} from 'next/navigation'
import {ChevronDown,ChevronRight,Filter,X} from 'lucide-react'
import {useState,type ReactNode} from 'react'
import {useStore} from '@/hooks/use-store'
import {categoryPath,filterProducts,findCategory} from '@/lib/catalog'
import {activeFilters,priceBounds,readFilters} from '@/lib/catalog-filters'
import {Button,Container,EmptyState,Modal} from '@/components/ui'
import {ProductGrid} from './cards'
import {FilterForm} from './filter-form'
import {CatalogLoading} from './catalog-loading'

export function Breadcrumbs({children}:{children:ReactNode}){
  return <nav className="breadcrumbs" aria-label="Хлебные крошки"><Link href="/">Главная</Link><ChevronRight size={14} aria-hidden/>{children}</nav>
}

type Mode='catalog'|'new'|'search'
const route={catalog:'/catalog',new:'/new',search:'/search'}
const titles={catalog:'Каталог товаров',new:'Новые поступления',search:'Результаты поиска'}
const perPage=12

export function Catalog({mode='catalog'}:{mode?:Mode}){
  const searchParams=useSearchParams()
  const router=useRouter()
  const {data:{products,categories,settings},ready,inventoryActive}=useStore()
  const [filtersOpen,setFiltersOpen]=useState(false)
  const params=new URLSearchParams(searchParams)
  const latest=mode==='new'
  const values=readFilters(params)
  if(latest)values.new=false
  const chips=activeFilters(values,categories)
  const bounds=priceBounds(products)
  const sort=params.get('sort') || ''
  const selected=findCategory(categories,values.category)
  const parent=selected?.parentId ? findCategory(categories,selected.parentId) : undefined

  function results(query:URLSearchParams){
    const effective=new URLSearchParams(query)
    if(latest){
      effective.set('new','1')
      if(!effective.has('sort'))effective.set('sort','new')
    }
    return filterProducts(products,categories,effective)
  }

  const rows=results(params)
  const shown=Number(params.get('shown'))
  const limit=Number.isSafeInteger(shown) && shown>=perPage ? shown : perPage

  function navigate(query:URLSearchParams,replace=false){
    const suffix=query.toString()
    const url=route[mode]+(suffix?'?'+suffix:'')
    if(replace)router.replace(url,{scroll:false})
    else router.push(url,{scroll:false})
  }

  function apply(query:URLSearchParams){
    if(sort)query.set('sort',sort)
    setFiltersOpen(false)
    navigate(query)
  }

  const filterForm=(mobile=false)=><FilterForm key={JSON.stringify(values)} values={values} categories={categories}
    bounds={bounds} latest={latest} mobile={mobile} count={query=>results(query).length} onApply={apply}
    onReset={()=>apply(new URLSearchParams())}/>

  if(!ready)return <CatalogLoading title={titles[mode]}/>
  return <Container className="page">
    <Breadcrumbs>
      {selected && <><Link href="/catalog">Каталог</Link><ChevronRight size={14} aria-hidden/></>}
      {parent && <><Link href={categoryPath(parent)}>{parent.name}</Link><ChevronRight size={14} aria-hidden/></>}
      <span aria-current="page">{selected?.name || titles[mode]}</span>
    </Breadcrumbs>
    <h1>{selected?.name || titles[mode]}</h1>
    {mode==='search' && params.get('q') && <p className="muted">По запросу «{params.get('q')}»</p>}
    {inventoryActive ? <p className="notice">Для товаров из учётной системы цены и остатки показаны по последней выгрузке.</p> : settings.demo && <p className="notice">Демонстрационный каталог. Цены, наличие и ассортимент приведены для примера.</p>}
    <div className="catalog-layout">
      <aside className="filter-sidebar refined-sidebar" aria-label="Фильтры каталога">{filterForm()}</aside>
      <div className="catalog-results">
        <div className="catalog-toolbar">
          <span aria-live="polite" aria-atomic="true">Найдено товаров: <b>{rows.length}</b></span>
          <Button className="filter-trigger" variant="outline" aria-haspopup="dialog" aria-expanded={filtersOpen} onClick={()=>setFiltersOpen(true)}>
            <Filter size={17} aria-hidden/> Фильтры {chips.length>0 && <span className="filter-counter">{chips.length}</span>}
          </Button>
          <label className="catalog-sort">
            <span className="sr-only">Сортировка</span>
            <select className="input" value={sort} onChange={event=>{
              const next=new URLSearchParams(params)
              if(event.target.value)next.set('sort',event.target.value);else next.delete('sort')
              next.delete('shown')
              navigate(next)
            }}>
              <option value="">{latest?'Сначала новые':'По умолчанию'}</option>
              <option value="price-asc">Сначала дешевле</option>
              <option value="price-desc">Сначала дороже</option>
              <option value="name">По названию</option>
              {!latest && <option value="new">Сначала новые</option>}
            </select><ChevronDown size={16} aria-hidden/>
          </label>
        </div>
        {chips.length>0 && <ul className="active-filters" aria-label="Активные фильтры">
          {chips.map(({keys,text})=><li key={keys.join('-')}>
            <button type="button" aria-label={'Убрать фильтр «'+text+'»'} onClick={()=>{
              const next=new URLSearchParams(params)
              keys.forEach(key=>next.delete(key))
              next.delete('shown')
              navigate(next)
            }}>{text}<X size={14} aria-hidden/></button>
          </li>)}
          <li><Button variant="ghost" onClick={()=>apply(new URLSearchParams())}>Сбросить всё</Button></li>
        </ul>}
        {rows.length ? <>
          <ProductGrid products={rows.slice(0,limit)}/>
          {rows.length>limit && <div className="load-more">
            <small className="muted">Показано {limit} из {rows.length}</small>
            <Button variant="outline" onClick={()=>{
              const next=new URLSearchParams(params)
              next.set('shown',String(limit+perPage))
              navigate(next,true)
            }}>Показать ещё</Button>
          </div>}
        </> : <EmptyState brand title="Товары не найдены" action={<Button variant="outline" onClick={()=>apply(new URLSearchParams())}>Сбросить фильтры</Button>}>
          Измените запрос или выберите другую категорию.
        </EmptyState>}
      </div>
    </div>
    {filtersOpen && <Modal title="Фильтры каталога" className="filter-sheet" onClose={()=>setFiltersOpen(false)}>{filterForm(true)}</Modal>}
  </Container>
}
