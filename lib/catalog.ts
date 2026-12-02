import type {Category, Product} from '@/types/store'
export const money = (price:number) => new Intl.NumberFormat('ru-RU',{style:'currency',currency:'RUB',maximumFractionDigits:2,minimumFractionDigits:0}).format(price)
export const normalize = (value:string) => value.trim().toLocaleLowerCase('ru').replaceAll('ё','е')
export const productPath = (product:Product) => '/product/'+product.slug
export const categoryPath = (category:Category) => '/catalog?category='+encodeURIComponent(category.id)
export const findCategory = (categories:Category[],id:string) => categories.find(category => category.id === id)
export const stockLabel = (product:Product) => product.stockStatus === 'in' ? 'В наличии' : 'Нет в наличии'

export function matchesProduct(product:Product, query:string, categories:Category[]) {
  const category = findCategory(categories,product.categoryId)
  const parent = category?.parentId ? findCategory(categories,category.parentId) : undefined
  const text = normalize([product.name,product.sku,product.barcode,category?.name,parent?.name].join(' '))
  return normalize(query).split(/\s+/).every(word => text.includes(word))
}

export function filterProducts(products:Product[], categories:Category[], params:URLSearchParams, publishedOnly=true) {
  const category = params.get('category'), query = params.get('q') || ''
  const min = params.get('min'), max = params.get('max')
  const rows = products.filter(product =>
    (!publishedOnly || product.isPublished) &&
    (!category || product.categoryId === category || findCategory(categories,product.categoryId)?.parentId === category) &&
    (!min || !Number.isFinite(Number(min)) || product.price >= Number(min)) &&
    (!max || !Number.isFinite(Number(max)) || product.price <= Number(max)) &&
    (!params.has('new') || product.isNew) &&
    (!params.has('stock') || product.stockStatus === 'in') &&
    matchesProduct(product,query,categories)
  )
  switch(params.get('sort')) {
    case 'price-asc': return rows.sort((a,b)=>a.price-b.price)
    case 'price-desc': return rows.sort((a,b)=>b.price-a.price)
    case 'name': return rows.sort((a,b)=>a.name.localeCompare(b.name,'ru'))
    case 'new': return rows.sort((a,b)=>b.createdAt.localeCompare(a.createdAt))
    default: return rows
  }
}

const productIllustration: Record<string,string> = {
  'laundry-powder':'washing-powder','laundry-gel':'detergent-jug',
  'linen-rinse':'cleaner-bottle','dish-gel':'cleaner-bottle','glass-cleaner':'washing',
  'frying-pan':'pan','dish-sponges':'sponge','aa-batteries':'battery',
  'watering-can':'watering-can','garden-spray':'washing',
}

export function productArt(product:Product, category?:Category) {
  return '/illustrations/'+(productIllustration[product.slug] || category?.icon || 'shapes')+'.svg'
}

export function newProduct(id=crypto.randomUUID(),time=new Date().toISOString()):Product {
  return {id,slug:id,sku:'',barcode:'',name:'',categoryId:'',description:'',price:0,quantity:0,stockStatus:'out',images:[],characteristics:{},isNew:false,isPopular:false,isPublished:false,createdAt:time,updatedAt:time}
}
