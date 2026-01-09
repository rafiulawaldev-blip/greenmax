'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { label: 'Home', href: '/' },
    { 
      label: 'About GreenMax', 
      href: '/about',
      submenu: [
        { label: 'Company Overview', href: '/about#overview' },
        { label: 'Manufacturing & Quality', href: '/about#manufacturing' },
        { label: 'Certifications & Compliance', href: '/about#certifications' },
      ]
    },
    { 
      label: 'Products', 
      href: '/products',
      submenu: [
        { label: '48V LiFePO4 Battery Series', href: '/products#48v-series' },
        { label: '60V LiFePO4 Battery Series', href: '/products#60v-series' },
        { label: 'Product Comparison', href: '/products#comparison' },
      ]
    },
    { 
      label: 'Applications', 
      href: '/applications',
      submenu: [
        { label: 'Solar Energy Storage', href: '/applications#solar' },
        { label: 'Residential ESS', href: '/applications#residential' },
        { label: 'Telecom & Backup Power', href: '/applications#telecom' },
        { label: 'Commercial & Industrial ESS', href: '/applications#commercial' },
      ]
    },
    { 
      label: 'OEM & Wholesale', 
      href: '/oem-wholesale',
      submenu: [
        { label: 'OEM/ODM Services', href: '/oem-wholesale#services' },
        { label: 'Bulk Order Process', href: '/oem-wholesale#process' },
      ]
    },
    { 
      label: 'Support', 
      href: '/support',
      submenu: [
        { label: 'Technical Specifications', href: '/support#specifications' },
        { label: 'FAQs', href: '/support#faqs' },
        { label: 'Warranty & After-Sales', href: '/support#warranty' },
      ]
    },
    { label: 'Contact Us', href: '/contact' },
  ]

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-primary-600">
            GreenMax
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <div key={item.href} className="relative group">
                <Link
                  href={item.href}
                  className="text-gray-700 hover:text-primary-600 transition-colors font-medium"
                >
                  {item.label}
                </Link>
                {item.submenu && (
                  <div className="absolute left-0 top-full mt-2 w-64 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
                    {item.submenu.map((subitem) => (
                      <Link
                        key={subitem.href}
                        href={subitem.href}
                        className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                      >
                        {subitem.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t">
            {navItems.map((item) => (
              <div key={item.href} className="py-2">
                <Link
                  href={item.href}
                  className="block text-gray-700 hover:text-primary-600 font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
                {item.submenu && (
                  <div className="pl-4 space-y-1">
                    {item.submenu.map((subitem) => (
                      <Link
                        key={subitem.href}
                        href={subitem.href}
                        className="block text-sm text-gray-600 hover:text-primary-600 py-1"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {subitem.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </nav>
    </header>
  )
}

