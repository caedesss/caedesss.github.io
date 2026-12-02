import type {Metadata} from 'next'
import {Breadcrumbs} from '@/components/catalog/catalog'
import {Container} from '@/components/ui'
export const metadata:Metadata={title:'Политика конфиденциальности',description:'Предварительная информация о хранении данных в браузере.'}
export default function Page(){
  return <Container className="page"><Breadcrumbs><span>Политика конфиденциальности</span></Breadcrumbs>
    <h1>Политика конфиденциальности</h1><p className="notice">Предварительный шаблон. Перед публикацией его нужно проверить и дополнить с учётом фактических процессов магазина.</p>
    <div className="paper prose"><h2>Данные в браузере</h2><p>Демонстрационная версия сохраняет избранное, настройки и загруженные в админ-панели материалы в браузере. Их можно удалить через настройки сайта в браузере.</p><h2>Внешние сайты</h2><p>Ссылки на карты и социальные сети открывают внешние сервисы. На этих страницах действуют их собственные политики конфиденциальности.</p></div>
  </Container>
}
