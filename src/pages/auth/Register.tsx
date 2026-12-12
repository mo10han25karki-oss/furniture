import RegisterForm from "@/components/auth/RegisterForm"
import { Icons } from "@/components/ui/icons"
import { Link } from "react-router"

function Register() {
  return (
    <div className="flex min-h-screen place-content-center">
      <Link
        to="/"
        className="fixed top-6 left-8 flex items-center text-lg font-bold tracking-tight text-foreground/80 transition-colors hover:text-foreground"
      >
        <Icons.logo className="mr-2 size-6" aria-hidden="true" />
        <span>Furniture Shop</span>
      </Link>

      <div className="flex min-h-screen w-full items-center justify-center p-6 md:p-10">
        <RegisterForm className="w-full max-w-sm" />
      </div>
    </div>
  )
}

export default Register
