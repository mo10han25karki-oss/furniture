import { Link } from "react-router"
import couch from "@/data/images/couch.png"
import { Button } from "@/components/ui/button"
import CarouselCard from "@/components/products/CarouselCard"
import { products } from "@/data/products"
import { posts } from "@/data/posts"
import BlogCard from "@/components/blogs/BlogCard"
import ProductCard from "@/components/products/ProductCard"

const samplePosts = posts.slice(0, 3)
const sampleProducts = products.slice(0, 4)

console.log("samplePosts", samplePosts)

const Title = ({
  title,
  href,
  sideText,
}: {
  title: string
  href: string
  sideText: string
}) => (
  <div className="mt-28 mb-10 flex flex-col px-4 md:flex-row md:justify-between md:px-4">
    <h2 className="mb-4 text-2xl font-bold md:mb-0">{title}</h2>
    <Link to={href} className="font-semibold text-muted-foreground underline">
      {sideText}
    </Link>
  </div>
)

function Home() {
  return (
    <div className="container mx-auto">
      <div className="flex flex-col justify-between lg:flex-row">
        <div className="my-8 text-center lg:mt-16 lg:mb-0 lg:w-3/7 lg:text-left">
          <h1 className="mb-4 text-4xl font-extrabold text-own lg:mb-4 lg:text-5xl">
            Modern Interior Design Studio
          </h1>
          <p className="mb-6 text-own lg:mb-8">
            Transform your space with timeless designs, quality craftsmanship,
            and furniture that feels like home.
          </p>
          <div className="">
            <Button className="mr-2 rounded-full bg-orange-300 px-6 py-6 text-base hover:bg-own">
              <Link to="#">Shop Now</Link>
            </Button>
            <Button
              variant={"outline"}
              className="rounded-full px-6 py-6 text-base text-own"
            >
              <Link to="#">Explore</Link>
            </Button>
          </div>
        </div>
        <img src={couch} alt="Couch" className="w-full lg:w-4/7" />
      </div>
      <CarouselCard products={products} />
      <Title
        title="Feature Products"
        href="/products"
        sideText="View All Products"
      />
      <div className="grid grid-cols-2 gap-4 px-4 md:grid-cols-2 md:px-0 lg:grid-cols-4">
        {sampleProducts.map((product) => (
          <ProductCard product={product} key={product.id} />
        ))}
      </div>

      <Title title="Recent Blog" href="/blogs" sideText="View All Posts" />
      <BlogCard posts={samplePosts} />
    </div>
  )
}

export default Home
