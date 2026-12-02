import { createBrowserRouter } from "react-router"

import HomePage from "./pages/Home"
import AboutPage from "./pages/About"
import RootLayout from "./pages/RootLayout"
import ErrorPage from "./pages/Error"
import BlogPage from "./pages/blogs/Blog"
import BlogDetail from "./pages/blogs/BlogDetail"
import BlogRootLayout from "./pages/blogs/BlogRootLayout"

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    errorElement: <ErrorPage />,
    children: [
      { index: true, Component: HomePage },
      { path: "about", Component: AboutPage },
      {
        path: "blogs",
        Component: BlogRootLayout,
        children: [
          { index: true, Component: BlogPage },
          { path: ":postId", Component: BlogDetail },
        ],
      },
    ],
  },
])
