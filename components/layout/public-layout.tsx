import type {ReactNode} from 'react'
import {Header} from './header'
import {Footer} from './footer'
import {FeedbackProvider} from './feedback'
export function PublicLayout({children}:{children:ReactNode}){
  return <FeedbackProvider><Header/><main id="content">{children}</main><Footer/></FeedbackProvider>
}
