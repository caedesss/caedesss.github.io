import {readdir,rename} from 'node:fs/promises'
import {join} from 'node:path'

// Next.js #85374: Windows exports route segments into folders; the static client requests flat names.
async function flattenSegments(folder,output,prefix){
  for(const entry of await readdir(folder,{withFileTypes:true})){
    const source=join(folder,entry.name)
    if(entry.isDirectory())await flattenSegments(source,output,prefix+'.'+entry.name)
    else if(entry.name.endsWith('.txt'))await rename(source,join(output,prefix+'.'+entry.name))
  }
}

async function fixRoutes(folder){
  for(const entry of await readdir(folder,{withFileTypes:true})){
    if(!entry.isDirectory()||entry.name==='_next')continue
    const source=join(folder,entry.name)
    if(entry.name.startsWith('__next.'))await flattenSegments(source,folder,entry.name)
    else await fixRoutes(source)
  }
}

if(process.platform==='win32')await fixRoutes('out')
