import {storeName} from '@/config/store'
import type {Metadata} from 'next'
import {Suspense} from 'react'
import {Catalog} from '@/components/catalog/catalog'
import {CatalogLoading} from '@/components/catalog/catalog-loading'
export const metadata:Metadata={title:'Каталог хозяйственных товаров',description:`Посуда, бытовая химия, товары для дома и сада в демонстрационном каталоге «${storeName}».`}
export default function Page(){return <Suspense fallback={<CatalogLoading title="Каталог товаров"/>}><Catalog mode="catalog"/></Suspense>}
