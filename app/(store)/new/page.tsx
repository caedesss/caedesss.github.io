import {storeName} from '@/config/store'
import type {Metadata} from 'next'
import {Suspense} from 'react'
import {Catalog} from '@/components/catalog/catalog'
import {CatalogLoading} from '@/components/catalog/catalog-loading'
export const metadata:Metadata={title:'Новые поступления',description:`Посмотрите товары с отметкой «Новинка» в каталоге «${storeName}».`}
export default function Page(){return <Suspense fallback={<CatalogLoading title="Новые поступления"/>}><Catalog mode="new"/></Suspense>}
