import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { cartItems } from "@/data/carts"
import { Icons } from "../ui/icons"
import { Link } from "react-router"
import { ScrollArea } from "@/components/ui/scroll-area"
import CartItem from "@/components/carts/CartItem"
import { FormatPrice } from "@/lib/utils"

export default function CartSheet() {
  const itemCount = 4
  const amountTotal = 190

  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button
            variant="outline"
            size="icon"
            className="relative"
            aria-label="Open cart"
          >
            <Badge
              variant="destructive"
              className="absolute -top-2 -right-2 size-6 justify-center rounded-full bg-red-500 p-2.5 text-white"
            >
              {itemCount}
            </Badge>
            <Icons.cart className="size=6" aria-hidden="true" />
          </Button>
        }
      />
      <SheetContent
        side="right"
        className="w-full max-w-none sm:max-w-none md:w-100 md:max-w-100"
      >
        <SheetHeader className="items-center px-6 pb-0">
          <SheetTitle className="mb-4 text-center text-xl font-medium">
            Cart-{itemCount}
          </SheetTitle>
          <Separator />
        </SheetHeader>

        {cartItems.length > 0 ? (
          <>
            <ScrollArea className="h-[80vh] pb-8">
              <div className="">
                {cartItems.map((cart) => (
                  <CartItem cart={cart} />
                ))}
              </div>
            </ScrollArea>
            <div className="space-y-3">
              <div className="px-6">
                <Separator />
              </div>

              <div className="space-y-1.5 px-6 text-sm">
                <div className="flex justify-between">
                  <span className="">Shipping</span>
                  <span className="">Free</span>
                </div>
                <div className="flex justify-between">
                  <span className="">Taxes</span>
                  <span className="">Calculate at checkout</span>
                </div>
                <div className="flex justify-between">
                  <span className="">Total</span>
                  <span className="">
                    {FormatPrice(amountTotal.toFixed(2))}
                  </span>
                </div>
              </div>
              <SheetFooter className="px-6 pt-0">
                <SheetClose>
                  <Button type="submit" className="w-full">
                    <Link to="/checkout" aria-label="Check out">
                      Continue to Checkout
                    </Link>
                  </Button>
                </SheetClose>
              </SheetFooter>
            </div>
          </>
        ) : (
          <div className="flex h-full flex-col items-center justify-center space-y-1">
            <Icons.cart className="mb-4 size-16 text-muted-foreground" />
            <div className="text-xl font-medium text-muted-foreground">
              Your Cart is Empty.
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}
