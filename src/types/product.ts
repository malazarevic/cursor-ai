export interface Product {
  id: string
  title: string
  description: string
  price: number
  originalPrice?: number
  image: string
  rating: number
  reviewCount: number
  inStock?: boolean
  badge?: string
  discount?: number
}

export interface ProductCardProps {
  product: Product
  onAddToCart?: (productId: string) => void
  onProductClick?: (productId: string) => void
  showQuickView?: boolean
  onQuickView?: (productId: string) => void
}
