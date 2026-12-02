import type {WeeklyHours} from '@/lib/working-hours'

export type StockStatus = 'in' | 'out'
export interface Product {
  id: string; slug: string; sku: string; barcode: string; name: string; categoryId: string
  description: string; price: number; stockStatus: StockStatus; quantity: number
  images: string[]; characteristics: Record<string,string>; isNew: boolean; isPopular: boolean
  createdAt: string; updatedAt: string; isPublished: boolean; photographed?: boolean; inventoryCode?:string; inventoryUnit?:string
}
export interface Category { id: string; name: string; icon: string; parentId?: string }
export interface StoreSettings {
  name:string; city:string; address:string; phone:string; hours:string; weeklyHours?:WeeklyHours
  vk:string; max:string; slogan:string; intro:string; about:string; demo:boolean
}
export interface StoreData { products: Product[]; categories: Category[]; settings: StoreSettings }
