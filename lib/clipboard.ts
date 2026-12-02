export async function copyText(value:string){
  try{
    if(navigator.clipboard){
      await navigator.clipboard.writeText(value)
      return true
    }
  }catch{ /* Some browsers restrict Clipboard API to user-approved contexts. */ }
  const previous=document.activeElement
  const field=document.createElement('textarea')
  field.value=value
  field.readOnly=true
  field.className='sr-only'
  document.body.append(field)
  field.select()
  try{return document.execCommand('copy')}
  catch{return false}
  finally{
    field.remove()
    if(previous instanceof HTMLElement)previous.focus({preventScroll:true})
  }
}
