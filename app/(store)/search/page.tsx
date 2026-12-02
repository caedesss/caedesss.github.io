import {storeName} from '@/config/store'
import type {Metadata} from 'next'
import {Suspense} from 'react'
import {Catalog} from '@/components/catalog/catalog'
import {CatalogLoading} from '@/components/catalog/catalog-loading'
export const metadata:Metadata={title:'Поиск товаров',description:`Поиск по названию, категории и артикулу в каталоге «${storeName}».`,robots:{index:false,follow:false}}
export default function Page(){return <Suspense fallback={<CatalogLoading title="Результаты поиска"/>}><Catalog mode="search"/></Suspense>}
