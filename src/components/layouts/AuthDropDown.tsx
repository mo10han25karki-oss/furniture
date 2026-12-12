import { Icons } from "@/components/ui/icons"
import type { User } from "@/types"
import { Button } from "@/components/ui/button"
import { Link } from "react-router"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface UserProps {
  user: User
}

function AuthDropDown({ user }: UserProps) {
  if (!user) {
    return (
      <Button>
        <Link to="/singnin">
          Singn In
          <span className="sr-only"> Singn In </span>
        </Link>
      </Button>
    )
  }

  const initialName = `${user.firstName.charAt(0) ?? ""}${user.lastName.charAt(0) ?? ""}`

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        render={
          <Button variant="ghost" size="icon" className="size-8 rounded-full" />
        }
      >
        <Avatar className="size-8">
          <AvatarImage src={user.imageUrl} alt={initialName} />
          <AvatarFallback>{initialName}</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col space-y-1">
              <p className="text-sm leading-none font-medium">
                {user.firstName} {user.lastName}
              </p>
              <p className="text-sm leading-none text-muted-foreground">
                {user.email}
              </p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <Link to="#" className="felx-row flex">
              <Icons.dashboard className="mr-2 size-4" aria-hidden="true" />
              Dashboard
            </Link>
            <DropdownMenuShortcut>⇧⌘D</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Link to="#" className="felx-row flex">
              <Icons.gear className="mr-2 size-4" aria-hidden="true" />
              Setting
            </Link>
            <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuItem>
            <Link to="/login" className="felx-row flex">
              <Icons.exit className="mr-2 size-4" aria-hidden="true" />
              Log Out
            </Link>
            <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default AuthDropDown
