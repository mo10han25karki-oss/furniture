import { cn } from "@/lib/utils"
import { Link } from "react-router"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div className={cn("flex w-full flex-col gap-6", className)} {...props}>
      <Card className="w-full gap-6 py-6">
        <CardHeader className="px-6">
          <CardTitle className="text-xl font-semibold">Sign In</CardTitle>
          <CardDescription>
            Enter your phone number below to login to your account.
          </CardDescription>
        </CardHeader>

        <CardContent className="px-6">
          <form>
            <FieldGroup className="gap-4">
              {/* Phone Number */}
              <Field>
                <FieldLabel htmlFor="phone">Phone Number</FieldLabel>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="09*******"
                  autoComplete="tel"
                  required
                />
              </Field>

              {/* Password */}
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Password</FieldLabel>

                  <Link
                    to="/forgot-password"
                    className="ml-auto text-sm underline-offset-4 hover:underline"
                  >
                    Forgot your password?
                  </Link>
                </div>

                <Input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                />
              </Field>

              {/* Login Buttons */}
              <Field className="mt-2 gap-3">
                <Button type="submit" size="lg" className="w-full">
                  Sign In
                </Button>

                <Button
                  variant="outline"
                  type="button"
                  size="lg"
                  className="w-full"
                >
                  Sign In with Google
                </Button>

                <FieldDescription className="text-center">
                  Don't have an account?{" "}
                  <Link to="/register" className="underline underline-offset-4">
                    Sign Up
                  </Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
