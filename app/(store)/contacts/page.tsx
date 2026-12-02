import {storeName} from '@/config/store'
import type {Metadata} from 'next'
import {Breadcrumbs} from '@/components/catalog/catalog'
import {ContactBlock} from '@/components/layout/store-info'
import {Container} from '@/components/ui'
export const metadata:Metadata={title:'Контакты и расположение',description:`Контакты магазина «${storeName}». Курган, проспект Конституции, 1А. Ссылки на карты.`}
export default function Page(){return <><Container className="page page-intro"><Breadcrumbs><span>Контакты и расположение</span></Breadcrumbs><h1>Контакты и расположение</h1></Container><ContactBlock heading={false}/></>}
