'use client'
import Link from 'next/link'
import {Clock3,MapPin,Phone} from 'lucide-react'
import {nav} from '@/config/store'
import {useStore} from '@/hooks/use-store'
import {categoryPath} from '@/lib/catalog'
import {Container} from '@/components/ui'
import {Logo} from './header'
import {SocialLinks} from './social'
import {OpeningHours} from './opening-hours'

export function Footer(){
  const {data:{settings,categories}}=useStore()
  return <footer className="footer"><Container>
    <div className="footer-grid">
      <div><Logo/><p>Хозяйственные товары для дома, кухни, сада и повседневных дел.</p><SocialLinks/></div>
      <div><h2>Разделы</h2>{nav.map(([name,href])=><Link key={href} href={href}>{name}</Link>)}</div>
      <div><h2>Популярные категории</h2>{categories.filter(c=>!c.parentId).slice(0,5).map(c=><Link key={c.id} href={categoryPath(c)}>{c.name}</Link>)}</div>
      <div><h2>Наш магазин</h2><p><MapPin size={16}/>{settings.city}, {settings.address}</p><p><Clock3 size={16}/><OpeningHours hours={settings.weeklyHours}/></p><p><Phone size={16}/>{settings.phone || 'Телефон будет добавлен'}</p><Link className="text-link" href="/contacts">Как добраться</Link></div>
    </div>
    <div className="footer-base"><span>© {settings.name}</span><Link href="/privacy">Политика конфиденциальности</Link>{settings.demo && <span>Демонстрационная версия</span>}</div>
  </Container></footer>
}
