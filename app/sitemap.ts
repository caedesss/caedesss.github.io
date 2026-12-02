import type {MetadataRoute} from 'next'
import {indexable,siteUrl} from '@/config/store'
import {products} from '@/data/products'
export default function sitemap():MetadataRoute.Sitemap{
  if(!indexable)return []
  return ['/','/catalog','/new','/offers','/about','/contacts','/privacy',...products.filter(p=>p.isPublished).map(p=>'/product/'+p.slug)].map(path=>({url:new URL(path,siteUrl).href}))
}

export const dynamic='force-static'
