import {readFile} from 'node:fs/promises'
import type {Metadata} from 'next'
import {ProductDetail} from '@/components/catalog/product-detail'
import {products} from '@/data/products'
import {categories} from '@/data/categories'
import {settings} from '@/config/store'
import {withInventory} from '@/lib/catalog-overlay'
import type {WebsiteInventory} from '@/lib/inventory-types'

type Props={params:Promise<{slug:string}>}
export const dynamicParams=false

async function published(){
  const {catalog}=JSON.parse(await readFile('public/inventory.json','utf8')) as {catalog:WebsiteInventory|null}
  return withInventory({products,categories,settings},catalog).products.filter(product=>product.isPublished)
}
export async function generateStaticParams(){return (await published()).map(({slug})=>({slug}))}
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {slug}=await params
  const p=(await published()).find(product=>product.slug===slug)
  return p ? {title:p.name,description:p.description,openGraph:{title:p.name,description:p.description}} : {title:'Карточка товара',robots:{index:false,follow:false}}
}
export default async function Page({params}:Props){const {slug}=await params;return <ProductDetail key={slug} slug={slug}/>}
