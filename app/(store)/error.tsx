'use client'
import {Button,Container,EmptyState} from '@/components/ui'

export default function StoreError({reset}:{reset:()=>void}){
  return <Container className="page"><EmptyState brand title="Страница не загрузилась" action={
    <div className="state-actions"><Button onClick={reset}>Попробовать ещё раз</Button><Button href="/" variant="outline">На главную</Button></div>
  }>Повторите загрузку или вернитесь к разделам магазина.</EmptyState></Container>
}
