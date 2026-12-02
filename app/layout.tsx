import type {Metadata,Viewport} from 'next'
import type {ReactNode} from 'react'
import '@fontsource-variable/manrope'
import './globals.css'
import './details.css'
import './catalog-ux.css'
import './mobile.css'
import {BackToTop} from '@/components/layout/back-to-top'
import {StoreProvider} from '@/hooks/use-store'
import {indexable,siteUrl,storeName} from '@/config/store'

export const viewport:Viewport={viewportFit:'cover'}

export const metadata:Metadata={
  metadataBase:new URL(siteUrl),
  title:{default:`${storeName} — хозяйственные товары в Кургане`,template:`%s | ${storeName}`},
  description:`Магазин хозяйственных товаров «${storeName}». Товары для дома, кухни, уборки и сада в Кургане, проспект Конституции, 1А.`,
  applicationName:storeName,
  icons:{icon:'/favicon.svg'},
  robots:{index:indexable,follow:indexable},
  openGraph:{type:'website',locale:'ru_RU',siteName:storeName,title:`${storeName} — хозяйственные товары в Кургане`,description:'Каталог товаров для дома, контакты и адрес магазина в Кургане.'},
}
export default function RootLayout({children}:{children:ReactNode}){
  return <html lang="ru"><body><span className="sr-only" id="page-top" tabIndex={-1}>Начало страницы</span><StoreProvider>{children}<BackToTop/></StoreProvider></body></html>
}
