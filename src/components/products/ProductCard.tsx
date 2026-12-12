import { Link } from "react-router"
import { Icons } from "@/components/ui/icons"
import { Button } from "@/components/ui/button"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { Product } from "@/types"
import { FormatPrice, cn } from "@/lib/utils"

interface ProductProps extends React.HTMLAttributes<HTMLDivElement> {
  product: Product
}

function ProductCard({ product, className }: ProductProps) {
  return (
    <Card className={cn("w-full overflow-hidden rounded-lg p-0", className)}>
      <Link to={`/products/${product.id}`} aria-label={product.name}>
        <CardHeader className="p-0">
          <AspectRatio ratio={1 / 1} className="bg-muted">
            <img
              src={product.images[0]}
              alt="product image"
              className="size-full object-cover"
              loading="lazy"
            />
          </AspectRatio>
        </CardHeader>
        <CardContent className="space-y-1 border-t px-4 py-2">
          <CardTitle className="line-clamp-1">{product.name}</CardTitle>
          <CardDescription className="line-clamp-1">
            {FormatPrice(product.price)}
            {product.discount > 0 && (
              <span className="ml-2 font-extralight line-through">
                {FormatPrice(product.discount)}
              </span>
            )}
          </CardDescription>
        </CardContent>
      </Link>

      <CardFooter className="px-4 pt-1 pb-3">
        {product.status == "sold" ? (
          <Button
            size="sm"
            disabled={true}
            aria-label="Sold Out"
            className="h-8 w-full rounded-sm font-bold"
          >
            Sold Out
          </Button>
        ) : (
          <Button
            size="sm"
            aria-label="Add to Cart"
            className="h-8 w-full rounded-sm bg-own font-bold"
          >
            <Icons.plus className="" />
            Add to Cart
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}

export default ProductCard
