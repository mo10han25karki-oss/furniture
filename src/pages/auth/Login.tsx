import LoginForm from "@/components/auth/LoginForm"
import { Icons } from "@/components/ui/icons"
import Banner from "@/data/images/house.webp"
import { Link } from "react-router"

function Login() {
  return (
    <div className="relative">
      <Link
        to="/"
        className="fixed top-6 left-8 flex items-center text-lg font-bold tracking-tight text-foreground/80 transition-colors hover:text-foreground"
      >
        <Icons.logo className="mr-2 size-6" aria-hidden="true" />
        <span>Furniture Shop</span>
      </Link>
      <main className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
        <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
          <LoginForm className="w-full max-w-sm" />
        </div>
        <div className="relative hidden size-full lg:block">
          <img
            src={Banner}
            alt="Furniture Shop "
            className="absolute inset-0"
          />
        </div>
      </main>
    </div>
  )
}

export default Login
