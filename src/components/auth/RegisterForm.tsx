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

export default function RegisterForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div className={cn("flex w-full flex-col gap-6", className)} {...props}>
      <Card className="w-full gap-6 py-6">
        <CardHeader className="px-6">
          <CardTitle className="text-xl font-semibold">Sign Up</CardTitle>
          <CardDescription>
            Enter your phone number below to create a new account.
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
                </div>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                />
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Comfirm-Password</FieldLabel>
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
                  Sign Up
                </Button>

                <Button
                  variant="outline"
                  type="button"
                  size="lg"
                  className="w-full"
                >
                  Sign Up with Google
                </Button>

                <FieldDescription className="text-center">
                  Already have an account?{" "}
                  <Link to="/login" className="underline underline-offset-4">
                    Sign In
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
