import type {StoreSettings} from '@/types/store'
export const brandNames = {kalinka:'Калинка', allInOne:'Магазин в котором почти все есть'} as const
export const storeName:string = brandNames.allInOne
export const foundedYear = 2005

export const settings: StoreSettings = {
  name:storeName, city:'Курган', address:'проспект Конституции, 1А',
  phone:'+7 (912) 528-03-78', hours:'', weeklyHours:{
    mon:{opens:'08:00',closes:'19:00'}, tue:{opens:'08:00',closes:'19:00'},
    wed:{opens:'08:00',closes:'19:00'}, thu:{opens:'08:00',closes:'19:00'},
    fri:{opens:'08:00',closes:'19:00'}, sat:{opens:'08:00',closes:'19:00'},
    sun:{opens:'08:00',closes:'17:00'},
  }, vk:'https://vk.com/', max:'https://max.ru/',
  slogan:'Всё нужное для вашего дома',
  intro:`Хозяйственные товары, полезные мелочи и всё для повседневной жизни в магазине «${storeName}».`,
  about:`«${storeName}» — магазин хозяйственных товаров в Кургане. Здесь собраны вещи для кухни, уборки, хранения и ухода за домом, а также товары для сада и сезонных дел.`,
  demo:true,
}
export const nav = [['Главная','/'],['Каталог','/catalog'],['Новинки','/new'],['Акции','/offers'],['О магазине','/about'],['Контакты','/contacts']]
export const adminEnabled = process.env.KALINKA_ENABLE_ADMIN !== 'false'
export const siteUrl = process.env.KALINKA_SITE_URL || 'http://localhost:3000'
export const indexable = !settings.demo && process.env.KALINKA_PUBLIC_INDEXING === 'true'

export const storeVisit: {
  city:string; address:string; point:{latitude:number;longitude:number}
  entrancePhoto?:string; landmarks?:string[]; stops?:string[]
} = {
  city:'Курган',
  address:'проспект Конституции, 1А',
  // https://kurgan.spravka-region.ru/tags/sredstva-zasity-rastenij-udobrenia/Kalinka-hozajstvennyj-magazin-87
  point:{latitude:55.400388,longitude:65.216421},
}
