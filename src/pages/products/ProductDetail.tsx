import { useEffect, useMemo } from "react"
import { Link, useParams } from "react-router"
import { products } from "@/data/products"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import ProductCard from "@/components/products/ProductCard"
import { Icons } from "@/components/ui/icons"
import Autoplay from "embla-carousel-autoplay"
import { Separator } from "@/components/ui/separator"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import { FormatPrice } from "@/lib/utils"
import Rating from "@/components/products/Rating"
import AddtoFavourite from "@/components/products/AddtoFavourite"
import AddToCartForm from "@/components/products/AddToCartForm"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

function ProductDetail() {
  const { productId } = useParams()
  const product = products.find((product) => product.id === productId)

  const plugin = useMemo(
    () => Autoplay({ delay: 3000, stopOnInteraction: true }),
    []
  )

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }, [productId])

  return (
    <div className="container mx-auto px-4 md:px-0">
      <Button variant="outline" className="mt-8">
        <Link to="/products" className="inline-flex items-center gap-2">
          <Icons.arrowLeft />
          All Products
        </Link>
      </Button>
      <section className="my-6 flex flex-col gap-8 md:flex-row md:gap-16">
        <Carousel plugins={[plugin]} className="w-full md:w-1/2">
          <CarouselContent>
            {product?.images.map((image) => (
              <CarouselItem key={image}>
                <div className="p-1">
                  <img
                    src={image}
                    alt={product.name}
                    className="size-full rounded-md object-cover"
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
        <Separator className="mt-4 md:hidden" />
        <div className="flex w-full flex-col gap-4 md:w-1/2">
          <div className="space-y-2">
            <h2 className="line-clamp-1 text-2xl font-bold">{product?.name}</h2>
            <p className="text-base text-muted-foreground">
              {FormatPrice(Number(product?.price))}
            </p>
          </div>

          <Separator className="mt-1.5" />
          <p className="text-base text-muted-foreground">
            {product?.inventory} in Stock
          </p>
          <div className="flex items-center justify-between">
            <Rating rating={Number(product?.rating)} />
            <AddtoFavourite
              productId={String(product?.id)}
              rating={Number(product?.rating)}
            />
          </div>
          <AddToCartForm canBuy={product?.status === "active"} />
          <Separator className="mt-5" />
          <Accordion defaultValue={["item-1"]} className="w-full">
            <AccordionItem value="item-1" className="border-none">
              <AccordionTrigger>Description</AccordionTrigger>
              <AccordionContent>
                {product?.description ??
                  "No description is available for this product."}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>
      <section className="space-y-6 overflow-hidden">
        <h2 className="text-2xl font-bold">
          More Products from Furniture Shop
        </h2>
        <ScrollArea className="pb-8">
          <div className="flex gap-4">
            {products.slice(0, 4).map((item) => (
              <ProductCard key={item.id} product={item} className="min-w-65" />
            ))}
          </div>
        </ScrollArea>
      </section>
    </div>
  )
}

export default ProductDetail
