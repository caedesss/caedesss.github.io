import {storeVisit} from '@/config/store'

export function storeRoute(city:string,address:string){
  const {point}=storeVisit
  const destination=city===storeVisit.city && address===storeVisit.address ? point.latitude+','+point.longitude : city+', '+address
  return 'https://yandex.ru/maps/?rtext=~'+encodeURIComponent(destination)+'&rtt=auto'
}
