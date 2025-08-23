'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { ChevronDown, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SignInButton, SignUpButton, useUser, UserButton, useClerk } from '@clerk/nextjs'

interface DropdownItem {
  label: string
  href: string
  description?: string
  icon?: string
}

interface NavItem {
  label: string
  href?: string
  dropdown?: DropdownItem[]
}

const Navbar: React.FC = () => {
  const { isSignedIn, user } = useUser()
  const { openUserProfile } = useClerk()
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState<string | null>(null)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isClosing, setIsClosing] = useState(false)

  const navItems: NavItem[] = [
    {
      label: 'Product',
      dropdown: [
        { 
          label: 'AI Sales Agent', 
          href: '/product/sales-agent',
          description: 'Real-time AI sales assistant',
          icon: 'https://cdn.prod.website-files.com/61d72a2cda50bc679e28766b/660291d2396031dbada9c14c_sales.svg'
        },
        { 
          label: 'Product Guidance', 
          href: '/product/guidance',
          description: 'Expert product recommendations',
          icon: 'https://cdn.prod.website-files.com/61d72a2cda50bc679e28766b/6551ed0599137cd616f651ed_icon-spotlight.svg'
        },
        { 
          label: 'Customer Engagement', 
          href: '/product/engagement',
          description: '24/7 customer interaction',
          icon: 'https://cdn.prod.website-files.com/61d72a2cda50bc679e28766b/660291d2fe73e651c459c8e4_marketing.svg'
        },
        { 
          label: 'Sales Automation', 
          href: '/product/automation',
          description: 'Automated sales processes',
          icon: 'https://cdn.prod.website-files.com/61d72a2cda50bc679e28766b/6596c05946daeaa46d48bc47_icon-capture.svg'
        },
      ]
    },
    {
      label: 'Solutions',
      dropdown: [
        { 
          label: 'For D2C Brands', 
          href: '/solutions/d2c',
          description: 'Direct-to-consumer optimization',
          icon: 'https://cdn.prod.website-files.com/61d72a2cda50bc679e28766b/660291a49a00891f3a16bf47_showcase.svg'
        },
        { 
          label: 'For E-commerce', 
          href: '/solutions/ecommerce',
          description: 'Online store conversion boost',
          icon: 'https://cdn.prod.website-files.com/61d72a2cda50bc679e28766b/6551ed0599137cd616f651f2_icon-showcase.svg'
        },
        { 
          label: 'For Tech Products', 
          href: '/solutions/tech',
          description: 'Technical product guidance',
          icon: 'https://cdn.prod.website-files.com/61d72a2cda50bc679e28766b/6551ed0599137cd616f651ed_icon-spotlight.svg'
        },
        { 
          label: 'For Enterprise', 
          href: '/solutions/enterprise',
          description: 'Large-scale sales automation',
          icon: 'https://cdn.prod.website-files.com/61d72a2cda50bc679e28766b/65cba33f4b46bb630ad0edec_integrations.svg'
        },
      ]
    },
    {
      label: 'Resources',
      dropdown: [
        { 
          label: 'Case Studies', 
          href: '/case-studies',
          description: 'Customer success stories',
          icon: 'https://cdn.prod.website-files.com/61d72a2cda50bc679e28766b/660291a49a00891f3a16bf47_showcase.svg'
        },
        { 
          label: 'Blog', 
          href: '/blog',
          description: 'Sales and AI insights',
          icon: 'https://cdn.prod.website-files.com/61d72a2cda50bc679e28766b/6551ed0599137cd616f651ed_icon-spotlight.svg'
        },
        { 
          label: 'Documentation', 
          href: '/docs',
          description: 'Setup and integration guides',
          icon: 'https://cdn.prod.website-files.com/61d72a2cda50bc679e28766b/6596c05946daeaa46d48bc47_icon-capture.svg'
        },
        { 
          label: 'Help Center', 
          href: '/help',
          description: 'Support and tutorials',
          icon: 'https://cdn.prod.website-files.com/61d72a2cda50bc679e28766b/65cba33f4b46bb630ad0edec_integrations.svg'
        },
        { 
          label: 'ROI Calculator', 
          href: '/roi-calculator',
          description: 'Calculate your potential returns',
          icon: 'https://cdn.prod.website-files.com/61d72a2cda50bc679e28766b/660291a49a00891f3a16bf47_showcase.svg'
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

  const toggleMobileDropdown = (label: string) => {
    setMobileDropdownOpen(mobileDropdownOpen === label ? null : label)
  }

  const closeMobileMenu = () => {
    setIsClosing(true)
    setTimeout(() => {
      setIsMobileMenuOpen(false)
      setIsClosing(false)
    }, 500) // Match the animation duration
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
                 <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50 animate-in fade-in-0 slide-in-from-top-2 duration-500">
                  {item.dropdown.map((dropdownItem, dropdownIndex) => (
                    <Link
                      key={dropdownIndex}
                      href={dropdownItem.href}
                      className="flex items-start space-x-3 px-4 py-3 hover:bg-gray-50 transition-colors duration-150"
                    >
                      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
                        {dropdownItem.icon ? (
                          <img 
                            src={dropdownItem.icon} 
                            alt={dropdownItem.label}
                            className="w-5 h-5 filter brightness-0 contrast-200 drop-shadow-sm"
                          />
                        ) : (
                          <span className="text-gray-600 font-bold text-sm">
                            {dropdownItem.label.charAt(0)}
                          </span>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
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
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

                                   {/* Action Buttons */}
         <div className="flex items-center space-x-4 min-w-[280px] justify-end">
           {/* Mobile Menu Button */}
           <button
             onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
             className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-all duration-200 active:scale-95"
           >
             <Menu className={cn("w-6 h-6 text-gray-700 transition-transform duration-300 ease-out", isMobileMenuOpen && "rotate-90")} />
           </button>
           
           {/* Desktop Action Buttons */}
           {!isSignedIn ? (
             <div className="hidden md:flex items-center space-x-4">
               <SignInButton mode="modal">
                 <button
                   className="font-medium transition-all duration-200 px-4 py-2 rounded-lg hover:bg-gray-100 active:scale-95"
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
                   className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200"
                   style={{
                     fontSize: '1rem',
                     lineHeight: '1.5rem',
                   }}
                 >
                   Sign up for free
                 </button>
               </SignUpButton>
             </div>
           ) : (
             <div className="hidden md:flex items-center space-x-3">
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

       {/* Mobile Menu Overlay */}
       {(isMobileMenuOpen || isClosing) && (
         <div className={cn(
           "md:hidden fixed inset-0 z-50 transition-all duration-300",
           isClosing 
             ? "bg-black bg-opacity-0 animate-out fade-out-0" 
             : "bg-black bg-opacity-50 animate-in fade-in-0"
         )}>
           <div className={cn(
             "fixed right-0 top-0 h-full w-full bg-white shadow-xl transition-all duration-500 ease-out",
             isClosing 
               ? "translate-x-full animate-out slide-out-to-right" 
               : "translate-x-0 animate-in slide-in-from-right"
           )}>
             {/* Mobile Menu Header */}
             <div className="flex items-center justify-between p-6">
               <div className="flex items-center space-x-2">
                 <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                   <span className="text-white font-bold text-sm">G</span>
                 </div>
                 <span className="text-xl font-bold text-gray-900">Gotcha.ai</span>
               </div>
               <button
                 onClick={closeMobileMenu}
                 className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200 ml-6"
               >
                 <X className="w-6 h-6 text-gray-700" />
               </button>
             </div>

             {/* Mobile Menu Items */}
             <div className="pl-6 pr-8.5">
               <nav className="space-y-1">
                 {navItems.map((item, index) => (
                   <div key={index} className="border-b border-gray-100 last:border-b-0">
                     {item.dropdown ? (
                       <div className="py-4">
                         <button
                           onClick={() => toggleMobileDropdown(item.label)}
                           className="flex items-center justify-between w-full text-lg font-medium text-gray-900 mb-3"
                         >
                           {item.label}
                           <ChevronDown 
                             className={cn(
                               "w-5 h-5 text-gray-500 transition-transform duration-200",
                               mobileDropdownOpen === item.label && "rotate-180"
                             )} 
                           />
                         </button>
                         {mobileDropdownOpen === item.label && (
                           <div className="animate-in fade-in-0 slide-in-from-top-2 duration-200">
                             <div className="grid gap-2 p-3 bg-white rounded-lg border border-gray-200">
                               {item.dropdown.map((dropdownItem, dropdownIndex) => (
                                 <Link
                                   key={dropdownIndex}
                                   href={dropdownItem.href}
                                   className="flex items-start space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-all duration-150"
                                   onClick={closeMobileMenu}
                                 >
                                                                       <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                      {dropdownItem.icon ? (
                                        <img 
                                          src={dropdownItem.icon} 
                                          alt={dropdownItem.label}
                                          className="w-5 h-5 filter brightness-0 contrast-200 drop-shadow-sm"
                                        />
                                      ) : (
                                        <span className="text-gray-600 font-bold text-sm">
                                          {dropdownItem.label.charAt(0)}
                                        </span>
                                      )}
                                    </div>
                                   <div className="flex-1 min-w-0">
                                     <div 
                                       className="font-medium text-gray-900 mb-0.5"
                                       style={{
                                         fontSize: '0.875rem',
                                         lineHeight: '1.25rem',
                                       }}
                                     >
                                       {dropdownItem.label}
                                     </div>
                                     {dropdownItem.description && (
                                       <div 
                                         className="text-xs text-gray-600"
                                         style={{
                                           color: 'var(--gray500)',
                                           fontSize: '0.75rem',
                                           lineHeight: '1rem',
                                         }}
                                       >
                                         {dropdownItem.description}
                                       </div>
                                     )}
                                   </div>
                                 </Link>
                               ))}
                             </div>
                           </div>
                         )}
                       </div>
                     ) : (
                       <Link
                         href={item.href || '#'}
                         className="block py-4 text-lg font-medium text-gray-900 hover:text-gray-700 transition-colors duration-150"
                         onClick={closeMobileMenu}
                       >
                         {item.label}
                       </Link>
                     )}
                   </div>
                 ))}
               </nav>

               {/* Action Buttons for Logged Out Users */}
               {!isSignedIn && (
                 <div className="mt-6 pt-6 border-t border-gray-100 space-y-3">
                   <SignUpButton mode="modal">
                     <button 
                       className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-medium transition-colors duration-200"
                       onClick={closeMobileMenu}
                     >
                       Sign up for free
                     </button>
                   </SignUpButton>
                   <SignInButton mode="modal">
                     <button 
                       className="w-full bg-white border border-gray-300 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors duration-200"
                       onClick={closeMobileMenu}
                     >
                       Log in
                     </button>
                   </SignInButton>
                 </div>
               )}

               {/* Profile Section for Logged In Users */}
               {isSignedIn && (
                 <div className="mt-6 pt-6 border-t border-gray-100">
                   <button 
                     onClick={() => openUserProfile()}
                     className="w-full bg-white border border-gray-300 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors duration-200 cursor-pointer"
                   >
                     <div className="flex items-center justify-center space-x-3">
                       <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 overflow-hidden">
                         {user?.imageUrl ? (
                           <img 
                             src={user.imageUrl} 
                             alt={user?.firstName || 'Profile'}
                             className="w-full h-full object-cover rounded-full"
                           />
                         ) : (
                           <span className="text-gray-600 font-medium text-sm">
                             {user?.firstName?.[0] || user?.emailAddresses[0]?.emailAddress?.[0] || 'U'}
                           </span>
                         )}
                       </div>
                       <div className="text-center">
                         <div className="font-medium text-gray-700 text-sm">
                           {user?.firstName && user?.lastName ? `${user.firstName} ${user.lastName}` : user?.firstName || user?.emailAddresses[0]?.emailAddress}
                         </div>
                       </div>
                     </div>
                   </button>
                 </div>
               )}
             </div>
           </div>
         </div>
       )}
     </header>
  )
}

export default Navbar
