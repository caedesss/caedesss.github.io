let productFromCatalog:string|undefined

export function openedFromCatalog(slug:string){
  productFromCatalog=slug
}

export function takeCatalogOrigin(slug:string){
  const opened=productFromCatalog===slug
  productFromCatalog=undefined
  return opened
}
