import type {Product,StoreData} from '../types/store.ts'
import type {PublicStock,WebsiteInventory} from './inventory-types.ts'

function importedSlug(code:string){
  return /^\d+$/.test(code) ? 'inventory-'+code :
    'inventory-code-'+Array.from(code,character=>character.codePointAt(0)!.toString(16)).join('-')
}

function applySource(product:Product,row:PublicStock):Product{
  return {...product,inventoryCode:row.code,inventoryUnit:row.unit,name:row.name,price:row.price,
    quantity:row.quantity,stockStatus:row.quantity>0?'in':'out'}
}

export function withInventory(local:StoreData,catalog:WebsiteInventory|null):StoreData {
  if(!catalog)return local
  const byCode=new Map(catalog.products.map(product=>[product.code,product]))
  const missing=new Set(catalog.missingCodes)
  const categoryId=local.categories.find(category=>category.id==='misc')?.id ??
    local.categories.find(category=>!category.parentId)?.id ?? ''
  const products=local.products.flatMap(product=>{
    const code=product.inventoryCode ?? product.sku
    const row=byCode.get(code)
    if(row){
      byCode.delete(code)
      return [applySource(product,row)]
    }
    if(missing.has(code)||product.inventoryCode||product.id.startsWith('demo-'))return []
    return [product]
  })
  for(const row of byCode.values()){
    const product:Product={
      id:'inventory:'+row.code,slug:importedSlug(row.code),sku:row.code,barcode:'',
      name:row.name,categoryId,description:'',price:row.price,stockStatus:row.quantity>0?'in':'out',quantity:row.quantity,
      images:[],characteristics:{},isNew:false,isPopular:false,
      createdAt:catalog.updatedAt,updatedAt:catalog.updatedAt,isPublished:true,
    }
    products.push(applySource(product,row))
  }
  return {...local,products}
}

export function persistCatalogEdits(local:StoreData,view:StoreData,edited:StoreData):StoreData {
  if(local===view)return edited
  const oldById=new Map(local.products.map(product=>[product.id,product]))
  const visible=new Map(view.products.map(product=>[product.id,product]))
  const archived=local.products.filter(product=>!visible.has(product.id))
  const changed=edited.products.flatMap(product=>{
    const stored=oldById.get(product.id)
    if(visible.get(product.id)===product)return stored?[stored]:[]
    return [product]
  })
  return {...edited,products:[...archived,...changed]}
}
