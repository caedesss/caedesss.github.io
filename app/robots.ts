import type {MetadataRoute} from 'next'
import {indexable,siteUrl} from '@/config/store'
export default function robots():MetadataRoute.Robots{
  return indexable ? {rules:{userAgent:'*',allow:'/',disallow:['/admin','/favorites','/search']},sitemap:siteUrl+'/sitemap.xml'} : {rules:{userAgent:'*',disallow:'/'}}
}

export const dynamic='force-static'
