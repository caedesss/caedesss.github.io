'use client'
import {createContext,useCallback,useContext,useEffect,useMemo,useState,type ReactNode} from 'react'
import {initialData,repository} from '@/lib/repository'
import type {StoreData} from '@/types/store'
import type {WebsiteInventory} from '@/lib/inventory-types'
import {persistCatalogEdits,withInventory} from '@/lib/catalog-overlay'

interface StoreContextValue {
  data:StoreData; ready:boolean; storageError:boolean; favorites:string[]; inventoryActive:boolean; inventoryPending:boolean
  update:(change:(data:StoreData)=>StoreData)=>Promise<void>
  toggleFavorite:(id:string)=>void; clearFavorites:()=>void
}
const StoreContext = createContext<StoreContextValue|null>(null)
const favoriteKey = 'kalinka-favorites'

function getFavorites(fallback:string[]=[]):string[] {
  try {
    const list:unknown = JSON.parse(localStorage.getItem(favoriteKey) || '[]')
    return Array.isArray(list) ? list.filter((id):id is string=>typeof id==='string') : []
  } catch { return fallback }
}

export function StoreProvider({children}:{children:ReactNode}) {
  const [local,setData] = useState(initialData)
  const [localReady,setLocalReady] = useState(false)
  const [inventory,setInventory] = useState<WebsiteInventory|null>(null)
  const [inventoryPending,setInventoryPending] = useState(true)
  const data=useMemo(()=>withInventory(local,inventory),[local,inventory])
  const ready=localReady
  const [storageError,setStorageError] = useState(false)
  const [favorites,setFavorites] = useState<string[]>([])

  useEffect(()=>{
    let active = true
    const refresh = () => repository.load().then(value=>{if(active)setData(value)}).catch(()=>{if(active)setStorageError(true)}).finally(()=>{if(active)setLocalReady(true)})
    const readFavorites = () => setFavorites(getFavorites())
    const channel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('kalinka-store') : undefined
    if(channel) channel.onmessage = refresh
    void refresh()
    window.addEventListener('storage',readFavorites)
    const timer = window.setTimeout(readFavorites,0)
    return ()=>{ active=false; channel?.close(); window.clearTimeout(timer); window.removeEventListener('storage',readFavorites) }
  },[])

  useEffect(()=>{
    let active=true
    let inFlight=false
    async function refresh(){
      if(inFlight || document.visibilityState==='hidden')return
      inFlight=true
      try{
        const response=await fetch('/inventory.json',{cache:'no-store',signal:AbortSignal.timeout(8000)})
        if(!response.ok)return
        const {catalog}=await response.json() as {catalog:WebsiteInventory|null}
        if(active)setInventory(current=>current?.operationId===catalog?.operationId?current:catalog)
      }catch{ /* Keep the last snapshot on a temporary network failure. */ }
      finally{inFlight=false;if(active)setInventoryPending(false)}
    }
    void refresh()
    const timer=window.setInterval(refresh,15000)
    document.addEventListener('visibilitychange',refresh)
    window.addEventListener('focus',refresh)
    return ()=>{active=false;window.clearInterval(timer);document.removeEventListener('visibilitychange',refresh);window.removeEventListener('focus',refresh)}
  },[])

  const update = useCallback(async (change:(value:StoreData)=>StoreData)=>{
    setData(await repository.update(current=>{
      const view=withInventory(current,inventory)
      const edited=change(view)
      return edited===initialData?edited:persistCatalogEdits(current,view,edited)
    }))
    if(typeof BroadcastChannel !== 'undefined'){
      const channel = new BroadcastChannel('kalinka-store')
      channel.postMessage('changed')
      channel.close()
    }
  },[inventory])

  function saveFavorites(list:string[]) {
    try { localStorage.setItem(favoriteKey,JSON.stringify(list)) } catch { /* The list remains usable for this visit. */ }
    setFavorites(list)
  }

  return <StoreContext.Provider value={{data,ready,storageError,favorites,inventoryActive:Boolean(inventory),inventoryPending,update,toggleFavorite(id){
    const list = getFavorites(favorites)
    saveFavorites(list.includes(id) ? list.filter(item=>item!==id) : [...list,id])
  },clearFavorites(){saveFavorites([])}}}>{children}</StoreContext.Provider>
}

export function useStore() {
  const store = useContext(StoreContext)
  if(!store) throw new Error('StoreProvider is required')
  return store
}
