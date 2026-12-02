import type {Category,Product} from '@/types/store'
import {findCategory,money} from './catalog'

export interface Filters {
  q:string
  category:string
  min:string
  max:string
  stock:boolean
  new:boolean
}

export function readFilters(params:URLSearchParams):Filters {
  return {
    q:params.get('q') ?? '', category:params.get('category') ?? '',
    min:params.get('min') ?? '', max:params.get('max') ?? '',
    stock:params.has('stock'), new:params.has('new'),
  }
}

export function filterParams(filters:Filters) {
  const params=new URLSearchParams()
  for(const key of ['q','category','min','max'] as const){
    const value=filters[key].trim()
    if(value)params.set(key,value)
  }
  if(filters.new)params.set('new','1')
  if(filters.stock)params.set('stock','1')
  return params
}

export function priceBounds(products:Product[]){
  let min=Infinity, max=0
  for(const product of products){
    if(!product.isPublished || !Number.isFinite(product.price) || product.price<0)continue
    min=Math.min(min,product.price)
    max=Math.max(max,product.price)
  }
  return {min:Number.isFinite(min)?min:0,max}
}

export function priceError({min,max}:Filters){
  if([min,max].some(value=>value!=='' && !/^\d+(?:\.\d{1,2})?$/.test(value)))
    return 'Укажите неотрицательную цену с точностью до копеек.'
  if([min,max].some(value=>!Number.isFinite(Number(value))))
    return 'Укажите конечное значение цены.'
  if(min!=='' && max!=='' && Number(min)>Number(max))return 'Цена «от» не может превышать цену «до».'
  return ''
}

export function activeFilters(filters:Filters,categories:Category[]){
  const items:{keys:(keyof Filters)[];text:string}[]=[]
  if(filters.category)items.push({keys:['category'],text:findCategory(categories,filters.category)?.name || 'Категория'})
  if(filters.q)items.push({keys:['q'],text:'Поиск: '+filters.q})
  if(filters.min)items.push({keys:['min'],text:'От '+(Number.isFinite(Number(filters.min)) ? money(Number(filters.min)) : filters.min)})
  if(filters.max)items.push({keys:['max'],text:'До '+(Number.isFinite(Number(filters.max)) ? money(Number(filters.max)) : filters.max)})
  if(filters.stock)items.push({keys:['stock'],text:'В наличии'})
  if(filters.new)items.push({keys:['new'],text:'Новинки'})
  return items
}

const plural=new Intl.PluralRules('ru')
export function productCount(value:number){
  const form=plural.select(value)
  return value+' '+(form==='one'?'товар':form==='few'?'товара':'товаров')
}
