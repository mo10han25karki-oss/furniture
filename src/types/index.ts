export interface NavItem {
  title: string
  href?: string
  description?: string
}

export interface NavItemWithchildren extends NavItem {
  card?: NavItemWithchildren[]
  menu?: NavItemWithchildren[]
}

export type MainNavItem = NavItemWithchildren

export type Product = {
  id: string
  name: string
  description: string
  images: string[]
  categoryId: string
  price: number
  discount: number
  rating: number
  inventory: number
  status: string
}

export type Post = {
  id: string
  author: string
  title: string
  content: string
  image: string
  body: string
  updated_at: string
  tags: string[]
}

export type Category = {
  id: string
  label: string
}
