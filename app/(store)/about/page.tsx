import {storeName} from '@/config/store'
import type {Metadata} from 'next'
import {Breadcrumbs} from '@/components/catalog/catalog'
import {AboutBlock} from '@/components/layout/store-info'
import {Container} from '@/components/ui'
export const metadata:Metadata={title:'О магазине',description:`О магазине хозяйственных товаров «${storeName}» и его ассортименте в Кургане.`}
export default function Page(){return <><Container className="page page-intro"><Breadcrumbs><span>О магазине</span></Breadcrumbs><h1>О магазине</h1></Container><AboutBlock heading={false}/></>}
