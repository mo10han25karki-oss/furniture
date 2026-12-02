import type { Post } from "@/types"
import { Link } from "react-router"

interface PostProps {
  posts: Post[]
}

function BlogPostList({ posts }: PostProps) {
  return (
    <div className="my-8 grid grid-cols-1 gap-12 px-4 md:grid-cols-2 md:px-0 lg:grid-cols-3">
      {posts.map((post) => (
        <Link to={`/blogs/${post.id}`} key={post.id}>
          <img
            src={post.image}
            alt="Block post"
            className="mb-4 w-full rounded-xl"
          />
          <h2 className="line-clamp-1 text-lg font-extrabold">{post.title}</h2>
          <h3 className="my-2 line-clamp-4 text-sm font-normal">
            {post.content}
          </h3>
          <div className="text-sm">
            <span>
              <span className="">by </span>
              <span className="font-semibold">{post.author} </span>
              <span className="font-semibold">{post.updated_at}</span>
            </span>
          </div>
        </Link>
      ))}
    </div>
  )
}

export default BlogPostList
