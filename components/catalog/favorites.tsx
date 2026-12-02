'use client'
import {useState} from 'react'
import {Printer} from 'lucide-react'
import {useStore} from '@/hooks/use-store'
import {Button,Container,EmptyState,Modal} from '@/components/ui'
import {Breadcrumbs} from './catalog'
import {ProductGrid} from './cards'
import {useFeedback} from '@/components/layout/feedback'

export function Favorites(){
  const {data:{products,settings},favorites,ready,clearFavorites}=useStore()
  const notify=useFeedback()
  const [confirm,setConfirm]=useState(false)
  const rows=products.filter(p=>p.isPublished && favorites.includes(p.id))
  return <Container className="page"><Breadcrumbs><span>Избранное</span></Breadcrumbs><div className="title-row"><div><h1>Избранное</h1><p className="muted">Список покупок перед визитом в магазин</p></div>{rows.length>0 && <div className="state-actions"><Button variant="outline" onClick={()=>window.print()}><Printer size={17}/> Распечатать список</Button><Button variant="ghost" onClick={()=>setConfirm(true)}>Очистить список</Button></div>}</div>
    {rows.length ? <ProductGrid products={rows}/> : !ready ? <p className="notice" role="status">Загружаем избранное…</p> : <EmptyState brand title="Здесь пока пусто" action={<Button href="/catalog">Перейти в каталог</Button>}>Нажмите на сердечко у товара, чтобы сохранить его здесь.</EmptyState>}
    {rows.length>0 && <section className="print-shopping-list">
      <h1>Список покупок — {settings.name}</h1><p>{settings.city}, {settings.address}</p>
      <ul>{rows.map(product=><li key={product.id}><span aria-hidden="true"/> {product.name}{product.sku && <small>Артикул {product.sku}</small>}</li>)}</ul>
    </section>}
    {confirm && <Modal title="Очистить избранное?" onClose={()=>setConfirm(false)}><p>Все товары будут удалены из вашего списка.</p><div className="modal-actions"><Button variant="outline" onClick={()=>setConfirm(false)}>Отмена</Button><Button onClick={()=>{clearFavorites();setConfirm(false);notify('Список очищен')}}>Очистить список</Button></div></Modal>}
  </Container>
}
