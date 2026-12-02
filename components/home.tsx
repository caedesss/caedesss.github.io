'use client'
import {ArrowLeft,ArrowRight,Boxes,House,MapPin,ShoppingBasket} from 'lucide-react'
import {useRef,useState} from 'react'
import {foundedYear} from '@/config/store'
import {storeRoute} from '@/lib/store-route'
import {useStore} from '@/hooks/use-store'
import {offers} from '@/data/offers'
import {Button,Container,IconButton,Picture,SectionHeading} from '@/components/ui'
import {CategoryCard,ProductGrid} from '@/components/catalog/cards'
import {AboutBlock,ContactBlock,Faq,SocialBlock} from '@/components/layout/store-info'

function Hero(){
  const {data:{settings}}=useStore()
  const [index,setIndex]=useState(0)
  const touch=useRef<{x:number;y:number}|null>(null)
  const slides=[
    {eyebrow:'Магазин хозяйственных товаров',title:settings.slogan,text:settings.intro,summary:'Хозяйственные товары для кухни, уборки, сада и повседневных дел.',image:'general',url:'/catalog',label:'Смотреть каталог'},
    {eyebrow:'Посуда и кухонные принадлежности',title:'Уют начинается с кухни',text:'Посуда для готовки, принадлежности и полезные вещи для кухни на каждый день.',image:'kitchen',url:'/catalog?category=kitchen',label:'Смотреть товары для кухни'},
    {eyebrow:'Сезонный ассортимент',title:'Всё к новому сезону',text:'Подберите товары для сада, дома и сезонных дел.',image:'seasonal',url:'/catalog?category=seasonal',label:'Смотреть сезонные товары'},
  ]
  function move(step:number){setIndex(value=>(value+step+slides.length)%slides.length)}
  return <section className="hero" onTouchCancel={()=>{touch.current=null}} aria-roledescription="карусель" aria-label="Ассортимент магазина" onTouchStart={event=>{touch.current={x:event.touches[0].clientX,y:event.touches[0].clientY}}} onTouchEnd={event=>{
    if(!touch.current)return
    const x=event.changedTouches[0].clientX-touch.current.x, y=event.changedTouches[0].clientY-touch.current.y
    if(Math.abs(x)>45 && Math.abs(x)>Math.abs(y))move(x>0?-1:1)
    touch.current=null
  }}>
    <div className="hero-copy-stack">
      {slides.map((slide,i)=><div className="hero-copy" key={slide.image} data-active={index===i} inert={index!==i}>
        <p className="eyebrow"><i/>{slide.eyebrow}</p>
        {i===0 ? <h1>{slide.title}</h1> : <h2>{slide.title}</h2>}
        <p className={slide.summary?'hero-full-copy':undefined}>{slide.text}</p>
        {slide.summary && <p className="hero-short-copy">{slide.summary}</p>}
        {i===0 && <p className="hero-history">Рядом с вами с {foundedYear} года</p>}
        <div className="hero-actions"><Button href={slide.url}>{slide.label}<ArrowRight className="action-arrow" size={18}/></Button><Button href="/contacts" variant="outline" className="hero-contact"><MapPin size={17}/>Как нас найти</Button><a className="button button-outline hero-route" href={storeRoute(settings.city,settings.address)} target="_blank" rel="noopener noreferrer"><MapPin size={17}/>Маршрут</a></div>
      </div>)}
    </div>
    <div className="hero-visual" aria-hidden="true">
      {slides.map((slide,i)=><Picture className="hero-art" key={slide.image} data-active={index===i} src={'/illustrations/hero-'+slide.image+'.svg'} alt="" loading="eager" fetchPriority={i===0?'high':'low'}/>)}
    </div>
    <span className="sr-only" aria-live="polite" aria-atomic="true">{slides[index].title}</span>
    <div className="hero-controls">
      <div className="hero-dots">{slides.map((item,i)=><button type="button" aria-label={item.eyebrow} aria-pressed={index===i} key={item.image} onClick={()=>setIndex(i)}><span/></button>)}</div>
      <div className="hero-arrows"><IconButton aria-label="Предыдущий баннер" onClick={()=>move(-1)}><ArrowLeft size={17}/></IconButton><IconButton aria-label="Следующий баннер" onClick={()=>move(1)}><ArrowRight size={17}/></IconButton></div>
    </div>
  </section>
}

export function Home(){
  const {data:{products,categories,settings},ready,inventoryActive}=useStore()
  const published=ready?products.filter(p=>p.isPublished):[]
  const popular=published.filter(p=>p.isPopular)
  const featured=popular.length?popular:inventoryActive?published:[]
  const benefits=[
    {icon:Boxes,title:'Широкий ассортимент',text:'От бытовой химии до товаров для сада'},
    {icon:ShoppingBasket,title:'Всё в одном месте',text:'Покупки для дома за один визит'},
    {icon:MapPin,title:'Удобное расположение',text:settings.address},
    {icon:House,title:'На каждый день',text:'Полезные вещи для повседневных дел'},
  ]
  return <>
    <Container className="home-top"><Hero/><div className="benefits">{benefits.map(({icon:Icon,title,text})=><div key={title}><span className="benefit-icon"><Icon size={22}/></span><div><strong>{title}</strong><small>{text}</small></div></div>)}</div></Container>
    <Container className="section"><SectionHeading title="Категории товаров" action="Все категории" href="/catalog">Найдите нужное для дома, кухни и сада</SectionHeading><div className="category-grid">{categories.filter(c=>!c.parentId).map(c=><CategoryCard category={c} key={c.id}/>)}</div></Container>
    {featured.length>0 && <Container className="section"><SectionHeading title={popular.length?'Популярные товары':'Товары из каталога'} action="Весь каталог" href="/catalog"/><ProductGrid products={featured.slice(0,4)}/></Container>}
    {published.some(p=>p.isNew) && <Container className="section"><SectionHeading title="Новые поступления" action="Все новинки" href="/new"/><ProductGrid products={published.filter(p=>p.isNew).sort((a,b)=>b.createdAt.localeCompare(a.createdAt)).slice(0,4)}/></Container>}
    {offers.length>0 && <Container className="section"><SectionHeading title="Акции и предложения" action="Все предложения" href="/offers"/>{offers.map(offer=><article key={offer.title}><h3>{offer.title}</h3><p>{offer.text}</p></article>)}</Container>}
    <AboutBlock/><SocialBlock/><Faq/><ContactBlock/>
  </>
}
