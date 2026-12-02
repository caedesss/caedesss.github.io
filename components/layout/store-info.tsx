'use client'
import {Clock3,MapPin,Phone,Store} from 'lucide-react'
import {foundedYear} from '@/config/store'
import {useStore} from '@/hooks/use-store'
import {Container,SectionHeading} from '@/components/ui'
import {SocialLinks} from './social'
import {Directions} from './directions'
import {OpeningHours} from './opening-hours'

export function ContactBlock({heading=true}:{heading?:boolean}){
  const {data:{settings}}=useStore()
  return <Container className="section">
    {heading && <SectionHeading title="Контакты и расположение"/>}
    <div className="contact-grid">
      <div className="contact-details">
        <h2>{settings.name}</h2>
        <p><MapPin size={20}/><span><b>Адрес</b>{settings.city}, {settings.address}</span></p>
        <div className="contact-hours"><Clock3 size={20}/><OpeningHours hours={settings.weeklyHours} full/></div>
        <p><Phone size={20}/><span><b>Телефон</b>{settings.phone ? <a href={'tel:'+settings.phone.replace(/[^\d+]/g,'')}>{settings.phone}</a> : 'Будет добавлен'}</span></p>
        <SocialLinks/>
        {settings.demo && <small className="muted">Демонстрационные ссылки на соцсети</small>}
      </div>
      <Directions key={settings.city+settings.address} name={settings.name} city={settings.city} address={settings.address}/>
    </div>
  </Container>
}
export function AboutBlock({heading=true}:{heading?:boolean}){
  const {data:{settings}}=useStore()
  return <Container className="section"><div className="about-panel">
    <div><p className="eyebrow"><Store size={17}/> Магазин в Кургане</p>{heading && <h2>О магазине</h2>}<p>{settings.about} Работаем с {foundedYear} года.</p><p>Покупки можно сделать в магазине по адресу {settings.city}, {settings.address}.</p></div>
    <div className="store-photo"><Store size={38}/><span>Фотографии фасада и торгового зала появятся позже</span></div>
  </div></Container>
}
export function SocialBlock(){
  const {data:{settings}}=useStore()
  return <Container className="section"><div className="social-panel">
    <div><h2>Будьте в курсе новых поступлений</h2><p>{settings.demo?'Сообщество и канал магазина готовятся к запуску.':'Следите за новостями магазина.'}</p></div><SocialLinks/>
  </div></Container>
}
export function Faq(){
  const {data:{settings},inventoryActive}=useStore()
  const items=[
    ['Где находится магазин?',`Магазин находится по адресу: ${settings.city}, ${settings.address}.`],
    ['Есть ли доставка?','Покупки оформляются непосредственно в магазине. Доставка отсутствует.'],
    ['Как узнать наличие товара?',inventoryActive?'Остатки берутся из последней выгрузки. Наличие можно уточнить в магазине.':settings.demo?'Наличие на сайте показано для демонстрации. Актуальный ассортимент можно уточнить в магазине.':'Воспользуйтесь кнопкой «Уточнить наличие» на странице товара или обратитесь в магазин.'],
    ['Как узнать актуальную цену?',inventoryActive?'Цены обновляются после импорта. Текущую цену можно уточнить в магазине.':settings.demo?'Цены в каталоге демонстрационные. Актуальную цену можно уточнить в магазине.':'Подтвердите текущую цену перед покупкой в магазине.'],
    ['Как связаться с магазином?',settings.phone?`Телефон магазина: ${settings.phone}. Контакты и социальные ссылки есть в разделе «Контакты».`:'Телефон появится в разделе «Контакты». Сейчас можно обратиться в магазин по указанному адресу.'],
    ['Как узнать о новых поступлениях?',settings.demo?'Будущие обновления планируем размещать во ВКонтакте и MAX. Ссылки пока ведут на главные страницы сервисов.':'Следите за обновлениями в разделе «Новинки», во ВКонтакте и MAX.'],
  ]
  return <Container className="section faq"><SectionHeading title="Часто задаваемые вопросы"/><div>{items.map(([question,answer])=><details key={question}><summary>{question}<span aria-hidden/></summary><div className="faq-answer"><p>{answer}</p></div></details>)}</div></Container>
}
