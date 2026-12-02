import {products} from '@/data/products'
import {categories} from '@/data/categories'
import {brandNames,settings} from '@/config/store'
import type {StoreData} from '@/types/store'

export const initialData:StoreData = {products,categories,settings}
export interface StoreRepository {
  load():Promise<StoreData>
  update(change:(current:StoreData)=>StoreData):Promise<StoreData>
}

function withStoreDefaults(saved?:StoreData):StoreData {
  if(!saved)return initialData
  const legacy=saved.settings.weeklyHours===undefined
  return {...saved,settings:{
    ...settings,
    ...saved.settings,
    name:saved.settings.name===brandNames.kalinka && saved.settings.intro.startsWith('Хозяйственные товары, полезные мелочи') ? settings.name : saved.settings.name,
    intro:saved.settings.intro.startsWith('Хозяйственные товары, полезные мелочи') ? settings.intro : saved.settings.intro,
    about:saved.settings.about.includes(' — магазин хозяйственных товаров в Кургане. Здесь собраны вещи') ? settings.about : saved.settings.about,
    phone:legacy && !saved.settings.phone ? settings.phone : saved.settings.phone,
  }}
}

const key = 'store'
let connection:Promise<IDBDatabase> | undefined

function openDatabase() {
  connection ??= new Promise<IDBDatabase>((resolve,reject) => {
    const request = indexedDB.open('kalinka-demo',1)
    request.onupgradeneeded = () => request.result.createObjectStore('records')
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  }).catch((error:unknown) => { connection=undefined; throw error })
  return connection
}

export const repository:StoreRepository = {
  async load() {
    const db = await openDatabase()
    return new Promise((resolve,reject)=>{
      const request = db.transaction('records').objectStore('records').get(key)
      request.onsuccess = () => resolve(withStoreDefaults(request.result))
      request.onerror = () => reject(request.error)
    })
  },
  async update(change) {
    const db = await openDatabase()
    return new Promise((resolve,reject)=>{
      const transaction = db.transaction('records','readwrite')
      const records = transaction.objectStore('records')
      const read = records.get(key)
      let next:StoreData
      let failure:unknown
      read.onsuccess = () => {
        try {
          next = change(withStoreDefaults(read.result))
          records.put(next,key)
        } catch(error) {
          failure = error
          transaction.abort()
        }
      }
      transaction.oncomplete = () => resolve(next)
      transaction.onerror = transaction.onabort = () => reject(failure ?? transaction.error ?? new Error('Изменения не сохранены.'))
    })
  },
}
