"use client"

import * as React from "react"
import Link from "next/link"
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from "@/components/ui/navigation-menu"
import { navigationMenuTriggerStyle } from "@/components/ui/navigation-menu"

export function NavigationMenuDemo() {
  return (
    <NavigationMenu viewport={false}>
      <NavigationMenuList className="flex justify-between items-center w-full px-4">

        <div className="flex space-x-4">
          <NavigationMenuItem>
            <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
              <Link href="/">Home</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
              <Link href="/catalogo">Catálogo de Cursos</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
        </div>

        <div className="flex justify-center flex-shrink-0 w-40">
          <Link href="/">
            <img src="/quarta.png" className="h-28 w-auto block dark:hidden" />
            <img src="/primeira.png" className="h-28 w-auto hidden dark:block" />
          </Link>
        </div>
        <div className="flex space-x-4">
          <NavigationMenuItem>
            <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
              <Link href="/sobre">Sobre Nós</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
        </div>

      </NavigationMenuList>
    </NavigationMenu>
  )
}
