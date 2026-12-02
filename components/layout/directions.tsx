'use client'
import {ArrowUpRight,Copy,MapPin,Navigation} from 'lucide-react'
import {useEffect,useState} from 'react'
import {Button,Picture} from '@/components/ui'
import {storeVisit} from '@/config/store'
import {copyText} from '@/lib/clipboard'
import {useFeedback} from './feedback'

export function Directions({name,address,city}:{name:string;address:string;city:string}){
  const notify=useFeedback()
  const [map,setMap]=useState<'hidden'|'loading'|'ready'|'fallback'>('hidden')
  const completeAddress=city+', '+address
  const query=encodeURIComponent(completeAddress)
  const location=city===storeVisit.city && address===storeVisit.address ? storeVisit : null
  const point=location?.point
  const marker=point ? point.longitude+','+point.latitude : ''
  const yandex='https://yandex.ru/maps/?text='+query
  const route='https://yandex.ru/maps/?rtext=~'+encodeURIComponent(point ? point.latitude+','+point.longitude : completeAddress)+'&rtt=auto'
  const widget='https://yandex.ru/map-widget/v1/?'+(marker
    ? new URLSearchParams({ll:marker,pt:marker+',pm2rdm',z:'17',l:'map'})
    : new URLSearchParams({mode:'search',text:completeAddress})).toString()
  useEffect(()=>{
    if(map!=='loading')return
    const fail=()=>setMap('fallback')
    const timer=window.setTimeout(fail,8000)
    window.addEventListener('offline',fail)
    return ()=>{window.clearTimeout(timer);window.removeEventListener('offline',fail)}
  },[map])

  return <div className="directions">
    <h3>Как добраться</h3>
    <div className="direction-frame">
      {(map==='loading'||map==='ready') && <iframe title={'Яндекс Карты — '+name+', '+completeAddress} src={widget} loading="lazy"
        onLoad={()=>setMap(current=>current==='loading'?'ready':current)} onError={()=>setMap('fallback')}/>}
      {map!=='ready' && <div className="direction-placeholder">
        <MapPin size={26} aria-hidden/><strong>{completeAddress}</strong>
        {map==='loading' ? <span role="status">Загружаем Яндекс Карты…</span> : <>
          {map==='fallback' && <span>Карта недоступна. Адрес и ссылки на маршрут доступны ниже.</span>}
          <Button variant="outline" onClick={()=>setMap(navigator.onLine?'loading':'fallback')}>{map==='fallback'?'Повторить загрузку':'Показать карту'}</Button>
        </>}
      </div>}
    </div>
    <div className="direction-actions">
      <a className="button button-primary" href={route} target="_blank" rel="noopener noreferrer"><Navigation size={16}/> Построить маршрут</a>
      <Button variant="outline" onClick={async()=>{if(await copyText(completeAddress))notify('Адрес скопирован');else notify('Выделите адрес и скопируйте его вручную','info')}}><Copy size={16}/> Скопировать адрес</Button>
    </div>
    <nav className="direction-links" aria-label="Картографические сервисы">
      <a className="text-link" href={yandex} target="_blank" rel="noopener noreferrer">Яндекс Карты <ArrowUpRight size={14}/></a>
      <a className="text-link" href={'https://www.google.com/maps/search/?api=1&query='+query} target="_blank" rel="noopener noreferrer">Google Maps <ArrowUpRight size={14}/></a>
      <a className="text-link" href={'https://2gis.ru/search/'+query} target="_blank" rel="noopener noreferrer">2ГИС <ArrowUpRight size={14}/></a>
      {map==='ready' && <button className="text-link" type="button" onClick={()=>setMap('fallback')}>Карта не отображается?</button>}
    </nav>
    {location?.entrancePhoto && <figure className="entrance-photo">
      <Picture src={location.entrancePhoto} alt={'Вход в магазин «'+name+'»'}/><figcaption>Вход в магазин</figcaption>
    </figure>}
    {!!location?.landmarks?.length && <div><h4>Ориентиры</h4><ul>{location.landmarks.map(item=><li key={item}>{item}</li>)}</ul></div>}
    {!!location?.stops?.length && <div><h4>Ближайшие остановки</h4><ul>{location.stops.map(item=><li key={item}>{item}</li>)}</ul></div>}
  </div>
}
