'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SignInButton, SignUpButton, useUser, UserButton } from '@clerk/nextjs'

interface DropdownItem {
  label: string
  href: string
  description?: string
}

interface NavItem {
  label: string
  href?: string
  dropdown?: DropdownItem[]
}

const Navbar: React.FC = () => {
  const { isSignedIn, user } = useUser()
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [isScrolled, setIsScrolled] = useState(false)

  const navItems: NavItem[] = [
    {
      label: 'Product',
      dropdown: [
        { 
          label: 'AI Sales Agent', 
          href: '/product/sales-agent',
          description: 'Real-time AI sales assistant'
        },
        { 
          label: 'Product Guidance', 
          href: '/product/guidance',
          description: 'Expert product recommendations'
        },
        { 
          label: 'Customer Engagement', 
          href: '/product/engagement',
          description: '24/7 customer interaction'
        },
        { 
          label: 'Sales Automation', 
          href: '/product/automation',
          description: 'Automated sales processes'
        },
      ]
    },
    {
      label: 'Solutions',
      dropdown: [
        { 
          label: 'For D2C Brands', 
          href: '/solutions/d2c',
          description: 'Direct-to-consumer optimization'
        },
        { 
          label: 'For E-commerce', 
          href: '/solutions/ecommerce',
          description: 'Online store conversion boost'
        },
        { 
          label: 'For Tech Products', 
          href: '/solutions/tech',
          description: 'Technical product guidance'
        },
        { 
          label: 'For Enterprise', 
          href: '/solutions/enterprise',
          description: 'Large-scale sales automation'
        },
      ]
    },
    {
      label: 'Resources',
      dropdown: [
        { 
          label: 'Case Studies', 
          href: '/case-studies',
          description: 'Customer success stories'
        },
        { 
          label: 'Blog', 
          href: '/blog',
          description: 'Sales and AI insights'
        },
        { 
          label: 'Documentation', 
          href: '/docs',
          description: 'Setup and integration guides'
        },
        { 
          label: 'Help Center', 
          href: '/help',
          description: 'Support and tutorials'
        },
        { 
          label: 'ROI Calculator', 
          href: '/roi-calculator',
          description: 'Calculate your potential returns'
        },
      ]
    },
    {
      label: 'Pricing',
      href: '/pricing'
    }
  ]

  const handleMouseEnter = (label: string) => {
    setActiveDropdown(label)
  }

  const handleMouseLeave = () => {
    setActiveDropdown(null)
  }

  React.useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      
      if (currentScrollY > 100) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
      
      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  return (
    <header
      className={cn(
                 'fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-in-out',
         !isScrolled && 'bg-white'
      )}
    >
      <div
        className={cn(
          'flex items-center justify-between h-18 transition-all duration-700 ease-in-out',
                     isScrolled
             ? 'bg-white/95 backdrop-blur-md rounded-2xl shadow-xl mt-4 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 hover:shadow-2xl transform scale-[0.98] opacity-95'
             : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'
        )}
      >
        {/* Logo */}
        <div className="flex items-center">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">G</span>
            </div>
            <span className="text-xl font-bold text-gray-900">Gotcha.ai</span>
          </Link>
        </div>

        {/* Navigation Menu */}
        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item, index) => (
            <div
              key={index}
              className="relative"
              onMouseEnter={() => item.dropdown && handleMouseEnter(item.label)}
              onMouseLeave={() => item.dropdown && handleMouseLeave()}
            >
              <Link
                href={item.href || '#'}
                className={cn(
                  'flex items-center space-x-1 px-3 py-2 font-medium transition-colors duration-200',
                  activeDropdown === item.label && 'text-gray-900'
                )}
                style={{
                  color: 'var(--gray700)',
                  fontSize: '1rem',
                  lineHeight: '1.5rem',
                }}
              >
                <span>{item.label}</span>
                {item.dropdown && (
                                     <ChevronDown
                     className={cn(
                       'w-4 h-4 transition-transform duration-500 ease-in-out',
                       activeDropdown === item.label && 'rotate-180'
                     )}
                   />
                )}
              </Link>

                             {item.dropdown && activeDropdown === item.label && (
                 <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50 animate-in fade-in-0 slide-in-from-top-2 duration-500">
                  {item.dropdown.map((dropdownItem, dropdownIndex) => (
                    <Link
                      key={dropdownIndex}
                      href={dropdownItem.href}
                      className="block px-4 py-3 hover:bg-gray-50 transition-colors duration-150"
                    >
                      <div
                        className="font-medium"
                        style={{
                          color: 'var(--gray700)',
                          fontSize: '1rem',
                          lineHeight: '1.5rem',
                        }}
                      >
                        {dropdownItem.label}
                      </div>
                      {dropdownItem.description && (
                        <div
                          className="mt-1"
                          style={{
                            color: 'var(--gray500)',
                            fontSize: '0.875rem',
                            lineHeight: '1.25rem',
                          }}
                        >
                          {dropdownItem.description}
                        </div>
                      )}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

                          {/* Action Buttons */}
         <div className="flex items-center space-x-4 min-w-[280px] justify-end">
           {!isSignedIn ? (
             <>
               <SignInButton mode="modal">
                 <button
                   className="font-medium transition-all duration-200 px-4 py-4 rounded-lg hover:bg-gray-100 active:scale-95"
                   style={{
                     color: 'var(--gray700)',
                     fontSize: '1rem',
                     lineHeight: '1.5rem',
                   }}
                 >
                   Log in
                 </button>
               </SignInButton>
               <SignUpButton mode="modal">
                 <button
                   className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-4 rounded-lg font-medium transition-all duration-200"
                   style={{
                     fontSize: '1rem',
                     lineHeight: '1.5rem',
                   }}
                 >
                   Sign up for free
                 </button>
               </SignUpButton>
             </>
           ) : (
             <div className="flex items-center space-x-3">
               <div className="text-right">
                 <div className="text-sm font-medium text-gray-900" style={{ fontSize: '1rem', lineHeight: '1.5rem' }}>
                   {user?.firstName || user?.emailAddresses[0]?.emailAddress}
                 </div>
               </div>
               <UserButton 
                 appearance={{
                   elements: {
                     avatarBox: "w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm"
                   }
                 }}
               />
             </div>
           )}
         </div>
      </div>
    </header>
  )
}

export default Navbar
