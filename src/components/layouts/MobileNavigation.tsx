import { Link } from "react-router"

import { useEffect, useState } from "react"
import type { MainNavItem } from "@/types"
import { Icons } from "@/components/ui/icons"
import { siteConfig } from "@/config/site"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

interface MainNavigationProps {
  items?: MainNavItem[]
}

export default function MobileNavigation({ items }: MainNavigationProps) {
  const [isDesktop, setIsDesktop] = useState(false)
  const query = "(min-width: 1024px)"

  useEffect(() => {
    function onChange(event: MediaQueryListEvent) {
      setIsDesktop(event.matches)
    }
    const result = matchMedia(query)
    result.addEventListener("change", onChange)
    return () => result.removeEventListener("change", onChange)
  }, [query])
  if (isDesktop) {
    return null
  }

  return (
    <div className="lg:hidden">
      <Sheet>
        <SheetTrigger
          render={
            <Button variant="ghost" size="icon" className="size=5 ml-4">
              <Icons.menu aria-hidden="true" />
              <span className="sr-only">Toggle Menu</span>
            </Button>
          }
        />
        <SheetContent side="left" className="pt-9 pr-0 pl-3">
          <SheetClose>
            <Link to="/" className="flex items-center">
              <Icons.logo className="mr-2 size-4" />
              <span className="font-bold">{siteConfig.name}</span>
              <span className="sr-only">Home</span>
            </Link>
          </SheetClose>

          <ScrollArea className="my-4 h-[calc(100vh-8rem)] pb-8">
            <Accordion multiple className="w-full border-b border-black">
              <AccordionItem value="item-1" className="border-b-0">
                <AccordionTrigger className="hover:no-underline">
                  {items?.[0].title}
                </AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-col items-start gap-2 pl-3">
                    {items?.[0].card?.map((item) => (
                      <SheetClose key={item.title}>
                        <Link
                          to={String(item.href)}
                          className="w-full text-left text-foreground/70 no-underline! hover:no-underline!"
                        >
                          {item.title}
                        </Link>
                      </SheetClose>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <div className="mt-4 flex flex-col items-start space-y-2 font-medium">
              {items?.[0].menu?.map((item) => (
                <SheetClose key={item.title}>
                  <Link to={String(item.href)} className="w-full text-left">
                    {item.title}
                  </Link>
                </SheetClose>
              ))}
            </div>
          </ScrollArea>
        </SheetContent>
      </Sheet>
    </div>
  )
}
