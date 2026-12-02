'use client'
import Link from 'next/link'
import {useRouter} from 'next/navigation'
import {ArrowLeft,ChevronRight,MapPin,MessageCircle} from 'lucide-react'
import {useEffect,useRef,useState} from 'react'
import {useStore} from '@/hooks/use-store'
import {categoryPath,findCategory,money,productArt,productPath,stockLabel} from '@/lib/catalog'
import {takeCatalogOrigin} from '@/lib/catalog-navigation'
import {Badge,Button,Container,EmptyState,Modal,Picture,SectionHeading} from '@/components/ui'
import {SocialLinks} from '@/components/layout/social'
import {Breadcrumbs} from './catalog'
import {FavoriteButton,ProductGrid} from './cards'
import {ShareProduct} from './share-product'

export function ProductDetail({slug}:{slug:string}){
  const router=useRouter()
  const catalogReturn=useRef<string|null>(null)
  useEffect(()=>{
    if(takeCatalogOrigin(slug))catalogReturn.current=slug
  },[slug])
  const {data:{products,categories,settings},ready,inventoryPending}=useStore()
  const [photo,setPhoto]=useState(0),[contact,setContact]=useState(false)
  const product=products.find(p=>p.slug===slug && p.isPublished)
  if(!ready||(!product&&inventoryPending))return <Container className="page product-loading"><span className="sr-only" role="status">Загрузка товара</span>
    <div className="product-detail" aria-hidden="true"><div className="gallery-large"/><div className="loading-card"><i/><i/><i/></div></div>
  </Container>
  if(!product)return <Container className="page"><EmptyState title="Товар не найден" action={<Button href="/catalog">Вернуться в каталог</Button>}/></Container>
  const category=findCategory(categories,product.categoryId)
  const root=category?.parentId?findCategory(categories,category.parentId):category
  const art=productArt(product,category), photos=product.images.length ? product.images : [art]
  const similar=products.filter(p=>p.id!==product.id && p.isPublished && (p.categoryId===root?.id||findCategory(categories,p.categoryId)?.parentId===root?.id)).slice(0,4)
  return <Container className="page">
    <div className="product-mobile-back"><Link className="text-link" href="/catalog" onNavigate={event=>{
      if(catalogReturn.current===slug){event.preventDefault();router.back()}
    }}><ArrowLeft size={17} aria-hidden/> К каталогу</Link></div>
    <Breadcrumbs><Link href="/catalog">Каталог</Link>{root && <><ChevronRight size={14}/><Link href={categoryPath(root)}>{root.name}</Link></>}<ChevronRight size={14}/><span>{product.name}</span></Breadcrumbs>
    {settings.demo ? <p className="notice">Демо-товар. Цену и наличие уточняйте в магазине.</p> : product.inventoryCode && <p className="notice">Цена и остаток по последней выгрузке. Наличие уточняйте в магазине.</p>}
    <div className="product-detail product-overview">
      <div className="detail-copy product-summary">
        {product.isNew && <Badge>Новинка</Badge>}
        <h1>{product.name}</h1>
        <p className="muted">Артикул {product.sku}{product.inventoryUnit && ' · Единица продажи: '+product.inventoryUnit}</p>
        {category && <Link className="text-link" href={categoryPath(category)}>{category.name}</Link>}
        <div className="detail-price"><strong>{money(product.price)}</strong><span className={'stock '+product.stockStatus}><i/>{stockLabel(product)}</span></div>
      </div>
      <div className="gallery-column"><figure className="product-gallery"><div className={'gallery-large '+(product.images.length?'real-photo':'placeholder-art')}><Picture src={photos[photo] || photos[0]} key={photos[photo] || photos[0]} fallback={art} alt={product.images.length ? product.name : 'Иллюстрация категории: фото товара пока нет'} loading="eager"/></div><figcaption className={product.images.length?'gallery-fallback':''}>Иллюстрация · фото товара недоступно</figcaption></figure>
      {photos.length>1 && <div className="thumbnails">{photos.map((src,i)=><button aria-pressed={i===photo} aria-label={'Фото '+(i+1)} key={i} onClick={()=>setPhoto(i)}><Picture src={src} fallback={art} alt=""/></button>)}</div>}</div>
      <div className="detail-copy product-description">
        <p>{product.description || 'Описание будет добавлено.'}</p>
        {Object.keys(product.characteristics).length>0 && <div><h2>Характеристики</h2><dl>{Object.entries(product.characteristics).map(([name,value])=><div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl></div>}
        <div className="detail-actions"><Button onClick={()=>setContact(true)}><MessageCircle size={18}/> Уточнить наличие</Button><FavoriteButton product={product} full/><ShareProduct name={product.name} productPath={productPath(product)}/></div>
        <Link className="store-address" href="/contacts"><MapPin size={20}/><span>{settings.name}<small>{settings.city}, {settings.address}</small></span></Link>
      </div>
    </div>
    {similar.length>0 && <section className="section"><SectionHeading title="Похожие товары"/><ProductGrid products={similar}/></section>}
    {contact && <Modal title="Уточнить наличие" onClose={()=>setContact(false)}><p>При обращении укажите артикул {product.sku}.</p>{settings.demo && <p className="notice">Ссылки демонстрационные. Они ведут на главные страницы платформ.</p>}<SocialLinks/></Modal>}
  </Container>
}
