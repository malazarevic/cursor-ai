import React from 'react'
import Navbar from './Navbar'
import { NavItem } from '../types/navbar'

/**
 * Demo page showcasing the Navbar component
 * with various configurations and states
 */

const NavbarDemo: React.FC = () => {
  const navItems: NavItem[] = [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'products', label: 'Products', href: '#products', badge: 3 },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'contact', label: 'Contact', href: '#contact' },
    { id: 'blog', label: 'Blog', href: '#blog', badge: 12 },
  ]

  const sampleUser = {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    avatar: 'https://i.pravatar.cc/150?img=12',
    role: 'Admin',
  }

  const handleNavItemClick = (itemId: string) => {
    console.log('Navigation item clicked:', itemId)
    // Navigate to page or handle navigation
  }

  const handleSearch = (query: string) => {
    console.log('Search query:', query)
    // Perform search
    alert(`Searching for: ${query}`)
  }

  const handleUserMenuAction = (action: string) => {
    console.log('User menu action:', action)
    // Handle user menu actions
    switch (action) {
      case 'profile':
        alert('Opening profile...')
        break
      case 'settings':
        alert('Opening settings...')
        break
      case 'orders':
        alert('Opening orders...')
        break
      case 'logout':
        alert('Logging out...')
        break
      default:
        break
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar
        logo={
          <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            BrandName
          </span>
        }
        navItems={navItems}
        user={sampleUser}
        onNavItemClick={handleNavItemClick}
        onSearch={handleSearch}
        onUserMenuAction={handleUserMenuAction}
        showSearch={true}
      />

      {/* Demo Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Navbar Component Demo
          </h1>
          <p className="text-gray-600 mb-6">
            Scroll down to see the sticky navbar effect. The navbar changes
            appearance when scrolled.
          </p>

          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">
              Features Demonstrated:
            </h2>
            <ul className="list-disc list-inside space-y-2 text-gray-600">
              <li>Responsive design (mobile, tablet, desktop)</li>
              <li>Sticky navbar that changes on scroll</li>
              <li>Search bar with focus states</li>
              <li>User profile dropdown menu</li>
              <li>Mobile hamburger menu with smooth animations</li>
              <li>Navigation items with badges</li>
              <li>Accessibility features (ARIA labels, keyboard navigation)</li>
              <li>Smooth transitions and animations</li>
            </ul>
          </div>
        </div>

        {/* Scrollable Content to Test Sticky Navbar */}
        <div className="space-y-8">
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-lg shadow-md p-8"
              id={`section-${i + 1}`}
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Section {i + 1}
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
                reprehenderit in voluptate velit esse cillum dolore eu fugiat
                nulla pariatur. Excepteur sint occaecat cupidatat non proident,
                sunt in culpa qui officia deserunt mollit anim id est laborum.
              </p>
              <p className="text-gray-600 leading-relaxed mt-4">
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
                quae ab illo inventore veritatis et quasi architecto beatae vitae
                dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas
                sit aspernatur aut odit aut fugit, sed quia consequuntur magni
                dolores eos qui ratione voluptatem sequi nesciunt.
              </p>
            </div>
          ))}
        </div>

        {/* Instructions */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mt-8">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">
            Try These Interactions:
          </h3>
          <ul className="list-disc list-inside space-y-1 text-blue-800">
            <li>Scroll down to see the navbar change appearance</li>
            <li>Click on navigation items to see the click handler</li>
            <li>Use the search bar to test search functionality</li>
            <li>Click on the user avatar to open the dropdown menu</li>
            <li>Resize the browser to see the mobile hamburger menu</li>
            <li>Click the hamburger icon to toggle the mobile menu</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default NavbarDemo
