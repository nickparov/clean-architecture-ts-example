import type { ReactNode } from 'react'
import { layoutClassName } from './layoutClassNames'

type LayoutProps = {
  children: ReactNode
}

export function Layout({ children }: LayoutProps) {
  return <main className={layoutClassName}>{children}</main>
}
