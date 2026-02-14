import React from 'react'
import ProductCard from './ProductCard'
import { Product } from '../types/product'

/**
 * Demo page showcasing the ProductCard component
 * with various product examples
 */

const ProductCardDemo: React.FC = () => {
  const sampleProducts: Product[] = [
    {
      id: '1',
      title: 'Wireless Bluetooth Headphones',
      description:
        'Premium noise-cancelling headphones with 30-hour battery life and crystal-clear sound quality. Perfect for music lovers and professionals.',
      price: 199.99,
      originalPrice: 249.99,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
      rating: 4.5,
      reviewCount: 1234,
      inStock: true,
      badge: 'Best Seller',
      discount: 50.0,
    },
    {
      id: '2',
      title: 'Smart Watch Pro',
      description:
        'Advanced fitness tracking, heart rate monitoring, and smartphone notifications. Water-resistant design with 7-day battery life.',
      price: 299.99,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop',
      rating: 4.8,
      reviewCount: 856,
      inStock: true,
      badge: 'New',
    },
    {
      id: '3',
      title: 'Laptop Stand Ergonomic',
      description:
        'Adjustable aluminum laptop stand that improves posture and reduces neck strain. Compatible with all laptop sizes.',
      price: 49.99,
      originalPrice: 69.99,
      image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop',
      rating: 4.2,
      reviewCount: 342,
      inStock: true,
      discount: 20.0,
    },
    {
      id: '4',
      title: 'Mechanical Keyboard RGB',
      description:
        'Gaming mechanical keyboard with RGB backlighting, cherry MX switches, and programmable keys. Perfect for gamers and developers.',
      price: 129.99,
      image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=500&h=500&fit=crop',
      rating: 4.7,
      reviewCount: 2103,
      inStock: false,
      badge: 'Popular',
    },
    {
      id: '5',
      title: 'Wireless Mouse',
      description:
        'Ergonomic wireless mouse with precision tracking and long battery life. Comfortable design for extended use.',
      price: 29.99,
      image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&h=500&fit=crop',
      rating: 4.0,
      reviewCount: 567,
      inStock: true,
    },
    {
      id: '6',
      title: 'USB-C Hub Multiport',
      description:
        '7-in-1 USB-C hub with HDMI, USB 3.0 ports, SD card reader, and power delivery. Expand your laptop connectivity.',
      price: 39.99,
      originalPrice: 59.99,
      image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=500&h=500&fit=crop',
      rating: 4.3,
      reviewCount: 892,
      inStock: true,
      discount: 20.0,
    },
    {
      id: '7',
      title: 'Desk Lamp LED',
      description:
        'Modern LED desk lamp with adjustable brightness and color temperature. Touch controls and USB charging port.',
      price: 79.99,
      image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&h=500&fit=crop',
      rating: 4.6,
      reviewCount: 445,
      inStock: true,
    },
    {
      id: '8',
      title: 'Webcam HD 1080p',
      description:
        'High-definition webcam with auto-focus and built-in microphone. Perfect for video calls and streaming.',
      price: 89.99,
      originalPrice: 119.99,
      image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=500&h=500&fit=crop',
      rating: 4.4,
      reviewCount: 678,
      inStock: true,
      badge: 'Sale',
      discount: 30.0,
    },
  ]

  const handleAddToCart = async (productId: string) => {
    const product = sampleProducts.find((p) => p.id === productId)
    console.log('Adding to cart:', product?.title)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))
    alert(`Added ${product?.title} to cart!`)
  }

  const handleProductClick = (productId: string) => {
    const product = sampleProducts.find((p) => p.id === productId)
    console.log('Product clicked:', product?.title)
    // Navigate to product detail page
  }

  const handleQuickView = (productId: string) => {
    const product = sampleProducts.find((p) => p.id === productId)
    console.log('Quick view:', product?.title)
    alert(`Quick view: ${product?.title}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4">
      {/* Header */}
      <header className="max-w-7xl mx-auto mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
          ProductCard Component Demo
        </h1>
        <p className="text-gray-600 text-sm md:text-base">
          Showcasing e-commerce product cards with various features and states
        </p>
      </header>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sampleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
              onProductClick={handleProductClick}
              showQuickView={true}
              onQuickView={handleQuickView}
            />
          ))}
        </div>
      </div>

      {/* Features List */}
      <footer className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-200">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Component Features:
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm text-gray-600">
            <div className="flex items-start gap-2">
              <svg
                className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Responsive grid layout</span>
            </div>
            <div className="flex items-start gap-2">
              <svg
                className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Smooth hover animations</span>
            </div>
            <div className="flex items-start gap-2">
              <svg
                className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Star rating display</span>
            </div>
            <div className="flex items-start gap-2">
              <svg
                className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Price with discount display</span>
            </div>
            <div className="flex items-start gap-2">
              <svg
                className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Add to cart with loading state</span>
            </div>
            <div className="flex items-start gap-2">
              <svg
                className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Out of stock handling</span>
            </div>
            <div className="flex items-start gap-2">
              <svg
                className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Product badges (New, Sale, Best Seller)</span>
            </div>
            <div className="flex items-start gap-2">
              <svg
                className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Quick view button (on hover)</span>
            </div>
            <div className="flex items-start gap-2">
              <svg
                className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Full accessibility support</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default ProductCardDemo
