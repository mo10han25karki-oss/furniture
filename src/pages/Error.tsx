import { Link } from "react-router"
import Header from "@/components/layouts/Header"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../components/ui/card"
import Footer from "@/components/layouts/Footer"
import { Icons } from "@/components/ui/icons"

function Error() {
  return (
    <div className="flex min-h-screen flex-col overflow-hidden">
      <Header />
      <main className="mx-auto my-32 flex flex-1 items-center">
        <Card className="flex w-87.5 md:w-125 lg:w-125">
          <CardHeader className="place-items-center gap-2">
            <div className="mt-2 mb-4 grid size-20 place-items-center rounded-full border border-dashed border-muted-foreground/75">
              <Icons.exclamation
                className="size-10 text-muted-foreground/70"
                aria-hidden="true"
              />
            </div>

            <CardTitle>Oops!</CardTitle>
            <CardDescription>An Error Occur Here !!!!</CardDescription>
          </CardHeader>

          <CardFooter className="flex justify-center">
            <Button type="submit" className="rounded-2xl p-4">
              <Link to="/"> Go to Home Page.</Link>
            </Button>
          </CardFooter>
        </Card>
      </main>
      <Footer />
    </div>
  )
}

export default Error
