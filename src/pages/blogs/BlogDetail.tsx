import { useParams, Link } from "react-router"
import { Icons } from "@/components/ui/icons"
import { posts } from "@/data/posts"
import { Button } from "@/components/ui/button"
import RichTextRender from "@/components/blogs/RichTextRender"
import { useEffect } from "react"

function BlogDetail() {
  const { postId } = useParams()
  const post = posts.find((post) => post.id === postId)

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }, [postId])

  return (
    <div className="container mx-auto px-4 lg:px-0">
      <section className="flex flex-col lg:flex-row">
        <section className="w-full lg:w-3/4 lg:pr-16">
          <Button
            variant="outline"
            className="mt-8 mb-6"
            render={<Link to="/blogs" />}
          >
            <Icons.arrowLeft />
            All Posts
          </Button>
          {post ? (
            <>
              <h2 className="mb-3 text-3xl font-bold">{post.title}</h2>
              <div className="text-sm">
                <span>
                  <span className="">by </span>
                  <span className="font-semibold">{post.author} </span>
                  <span className="font-semibold">{post.updated_at}</span>
                </span>
              </div>
              <h3 className="my-6 text-base font-normal">{post.content}</h3>
              <img
                src={post.image}
                alt={post.title}
                className="w-full rounded-xl"
              />
              <RichTextRender body={post.body} className="my-8" />
              <div className="mb-12 space-x-2">
                {post.tags.map((tag) => (
                  <Button variant="secondary" key={tag}>
                    {tag}
                  </Button>
                ))}
              </div>
            </>
          ) : (
            <p className="mt-8 mb-16 text-center text-xl font-bold text-muted-foreground lg:mt-24">
              No Post Found
            </p>
          )}
        </section>
        <section className="w-full lg:mt-24 lg:w-1/4">
          <div className="mb-8 flex items-center gap-2 text-base font-semibold">
            <Icons.layer />
            <h3 className="">Othe blogs Posts</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1">
            {posts.map((post) => (
              <Link
                to={`/blogs/${post.id}`}
                className="mb-6 flex items-start gap-2"
              >
                <img
                  src={post.image}
                  alt="{post.title}"
                  className="w-1/4 rounded"
                />
                <div className="w-3/4 text-xs font-medium text-muted-foreground">
                  <p className="line-clamp-2">{post.content}</p>
                  <i>...See More</i>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </section>
    </div>
  )
}

export default BlogDetail
