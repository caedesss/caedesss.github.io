import {storeName} from '@/config/store'
import type {Metadata} from 'next'
import {Breadcrumbs} from '@/components/catalog/catalog'
import {Button,Container,EmptyState} from '@/components/ui'
import {offers} from '@/data/offers'
export const metadata:Metadata={title:'Акции и предложения',description:`Текущие предложения магазина «${storeName}».`}
export default function Page(){
  return <Container className="page"><Breadcrumbs><span>Акции</span></Breadcrumbs><h1>Акции и предложения</h1>
    {offers.length ? offers.map(offer=><article className="paper" key={offer.title}><h2>{offer.title}</h2><p>{offer.text}</p></article>) :
    <EmptyState title="Сейчас акций нет" action={<Button href="/catalog">Открыть каталог</Button>}>Здесь появятся предложения магазина.</EmptyState>}
  </Container>
}
