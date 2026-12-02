import {Container,Picture} from '@/components/ui'

export function CatalogLoading({title}:{title:string}){
  return <Container className="page">
    <h1>{title}</h1>
    <p className="notice catalog-loading-notice" role="status"><Picture src="/brand-mark.svg" width="22" height="22" alt=""/>Загружаем товары…</p>
    <div className="catalog-layout" aria-hidden="true">
      <div className="filter-sidebar loading-sidebar"><span/><span/><span/><span/></div>
      <div className="catalog-results"><div className="product-grid">
        {Array.from({length:6},(_,index)=><div className="product-card loading-card" key={index}><span/><i/><i/><i/></div>)}
      </div></div>
    </div>
  </Container>
}
