'use client'
import Link from 'next/link'
import {ArrowRight,Heart} from 'lucide-react'
import type {Category,Product} from '@/types/store'
import {useStore} from '@/hooks/use-store'
import {useFeedback} from '@/components/layout/feedback'
import {categoryPath,findCategory,money,productArt,productPath,stockLabel} from '@/lib/catalog'
import {Badge,Button,IconButton,Picture} from '@/components/ui'

export function CategoryCard({category}:{category:Category}){
  return <Link className="category-card" href={categoryPath(category)}>
    <Picture src={'/illustrations/'+category.icon+'.svg'} width="64" height="64" alt=""/>
    <span>{category.name}</span><ArrowRight className="action-arrow" size={17} aria-hidden/>
  </Link>
}
export function FavoriteButton({product,full=false}:{product:Product;full?:boolean}){
  const {favorites,toggleFavorite}=useStore()
  const notify=useFeedback()
  const liked=favorites.includes(product.id)
  const label=liked?'Убрать из избранного':'Добавить в избранное'
  const icon=<Heart className="favorite-heart" size={20} aria-hidden/>
  function toggle(){toggleFavorite(product.id);notify(liked?'Удалено из избранного':'Добавлено в избранное')}
  return full ? <Button variant="outline" aria-pressed={liked} onClick={toggle}>{icon}{label}</Button> :
    <IconButton className="card-heart" aria-label={label+' — '+product.name} aria-pressed={liked} onClick={toggle}>{icon}</IconButton>
}
export function ProductCard({product}:{product:Product}){
  const {data:{categories}}=useStore()
  const category=findCategory(categories,product.categoryId)
  const image=productArt(product,category)
  const root=category?.parentId ? findCategory(categories,category.parentId) : category
  return <article className="product-card">
    <div className="product-visual">
      <Link tabIndex={-1} aria-hidden="true" href={productPath(product)} className={product.images[0]?'real-photo':'placeholder-art'}>
        <Picture key={product.images[0] || image} src={product.images[0] || image} fallback={image} alt=""/>
      </Link>
      {product.isNew && <Badge>Новинка</Badge>}
      <FavoriteButton product={product}/>
    </div>
    <div className="product-info">
      <small>{root?.name || 'Товары для дома'}</small>
      <h3><Link href={productPath(product)}>{product.name}</Link></h3>
      <div className="product-price"><strong>{money(product.price)}</strong><span className={'stock '+product.stockStatus}><i/>{stockLabel(product)}</span></div>
      <Button href={productPath(product)} variant="outline">Подробнее <ArrowRight className="action-arrow" size={15}/></Button>
    </div>
  </article>
}
export function ProductGrid({products}:{products:Product[]}){return <div className="product-grid">{products.map(product=><ProductCard key={product.id} product={product}/>)}</div>}
