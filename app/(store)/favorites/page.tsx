import {storeName} from '@/config/store'
import type {Metadata} from 'next'
import {Favorites} from '@/components/catalog/favorites'
export const metadata:Metadata={title:'Избранное',description:`Ваш список покупок перед визитом в «${storeName}».`,robots:{index:false,follow:false}}
export default function Page(){return <Favorites/>}
