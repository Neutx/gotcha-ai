'use client'

import Link from 'next/link'
import { Authenticated, Unauthenticated } from 'convex/react'
import { UserButton, SignUpButton } from '@clerk/nextjs'
import { ArrowRight, CheckCircle, Shield, Zap, Users } from 'lucide-react'
import { useEffect, useState } from 'react'
import NotificationBanner from '@/components/NotificationBanner'

export default function Home() {
  const [currentText, setCurrentText] = useState('')
  const [isTyping, setIsTyping] = useState(true)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedCategory, setSelectedCategory] = useState('Gadgets')
  const animatedTexts = ['Live user conversions', 'Expert advisory to customers', 'Product comparisions and suggestions']

  const categories = [
    { id: 'Gadgets', icon: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z' },
    { id: 'Automation', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
    { id: 'Furnishing', icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4' },
    { id: 'Wellness', icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z' },
    { id: 'EVs', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
    { id: 'Personal Care', icon: 'M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z' }
  ]

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category)
  }

  useEffect(() => {
    let timeout: NodeJS.Timeout
    
    if (isTyping) {
      // Typing effect
      if (currentText.length < animatedTexts[currentIndex].length) {
        timeout = setTimeout(() => {
          setCurrentText(animatedTexts[currentIndex].slice(0, currentText.length + 1))
        }, 70)
      } else {
        // Wait before starting to erase
        timeout = setTimeout(() => {
          setIsTyping(false)
        }, 1500)
      }
    } else {
      // Erasing effect
      if (currentText.length > 0) {
        timeout = setTimeout(() => {
          setCurrentText(currentText.slice(0, -1))
        }, 15)
      } else {
        // Move to next text and start typing
        setCurrentIndex((prev) => (prev + 1) % animatedTexts.length)
        setIsTyping(true)
      }
    }

    return () => clearTimeout(timeout)
  }, [currentText, isTyping, currentIndex, animatedTexts])

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Circle Gradient */}
      <div className="relative overflow-hidden">
        {/* Circle Gradient Background - Only covers 70% of hero content */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[1600px] h-[800px] rounded-full bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 opacity-20 blur-3xl"></div>
          <div className="absolute w-[1200px] h-[600px] rounded-full bg-gradient-to-tr from-blue-300 via-blue-400 to-blue-500 opacity-30 blur-2xl"></div>
          <div className="absolute w-[400px] h-[400px] rounded-full bg-gradient-to-bl from-blue-200 via-blue-300 to-blue-400 opacity-25 blur-xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 lg:pt-24 pb-12 sm:pb-16">
          {/* Top Notification Banner */}
          <NotificationBanner text="Your personal AI Sales agent is" buttonText="Online" />

          {/* Animated AI Text Section */}
          <div className="text-left mb-6 sm:mb-8">
            <div className="text-3xl sm:text-3xl md:text-4xl lg:text-6xl font-medium text-gray-900 mb-2 leading-none">
              AI that&apos;ll take care of
            </div>
            <div className="text-xl sm:text-3xl md:text-4xl lg:text-6xl font-normal text-gray-900 mb-6 leading-none -mt-1 sm:-mt-2">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {currentText}
              </span>
              <span className="animate-pulse">|</span>
            </div>
          </div>

          <div className="text-left">
            <p className="text-base sm:text-lg lg:text-2xl text-gray-600 mb-6 sm:mb-8 max-w-2xl sm:max-w-3xl text-left mt-4 sm:mt-6">
              Create your first sales agent and make it live on your website all by yourself.
            </p>
            
            <div className="flex flex-row gap-3 sm:gap-4 justify-start mb-8 sm:mb-12 mt-6 sm:mt-8">
              <Unauthenticated>
                <Link href="/login">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-8 py-3 rounded-xl text-sm sm:text-base font-semibold flex items-center justify-center space-x-2 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 border-0">
                    <span>Get Started</span>
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </Link>
                <Link 
                  href="https://calendly.com/your-demo-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white hover:bg-gray-50 text-gray-700 px-6 sm:px-8 py-3 rounded-xl text-sm sm:text-base font-semibold transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 border border-gray-200 hover:border-gray-300"
                >
                  Talk to Sales
                </Link>
              </Unauthenticated>
              
              <Authenticated>
                <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto">
                  <UserButton />
                  <Link 
                    href="/dashboard"
                    className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-6 py-3 rounded-lg text-sm sm:text-base font-semibold flex items-center justify-center space-x-2 transition-colors duration-200 shadow-lg hover:shadow-xl"
                  >
                    <span>Go to Dashboard</span>
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </Link>
                </div>
              </Authenticated>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 lg:gap-6 text-xs sm:text-sm text-gray-500 mb-8 sm:mb-12">
              <div className="flex items-center space-x-2 bg-white/60 backdrop-blur-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-full transition-all duration-500 hover:scale-102 hover:shadow-md hover:bg-white/70 cursor-pointer group w-52 sm:w-60 justify-center">
                <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-green-500 transition-colors duration-500 group-hover:text-green-600" />
                <span className="transition-colors duration-500 group-hover:text-gray-600 text-center whitespace-nowrap">Conversion Rate Uplift</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/60 backdrop-blur-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-full transition-all duration-500 hover:scale-102 hover:shadow-md hover:bg-white/70 cursor-pointer group w-52 sm:w-60 justify-center">
                <Shield className="w-3 h-3 sm:w-4 sm:h-4 text-blue-500 transition-colors duration-500 group-hover:text-blue-600" />
                <span className="transition-colors duration-500 group-hover:text-gray-600 text-center whitespace-nowrap">24/7 Customer Engagement</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/60 backdrop-blur-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-full transition-all duration-500 hover:scale-102 hover:shadow-md hover:bg-white/70 cursor-pointer group w-52 sm:w-60 justify-center">
                <Users className="w-3 h-3 sm:w-4 sm:h-4 text-purple-500 transition-colors duration-500 group-hover:text-purple-600" />
                <span className="transition-colors duration-500 group-hover:text-gray-600 text-center whitespace-nowrap">Real-time Sales Automation</span>
              </div>
            </div>

            {/* Chatbox Section - Now inside hero with white background */}
            <div className="mt-12 sm:mt-16 lg:mt-20">
              {/* Play with this Your Agent Banner */}
              <div className="flex justify-end mb-3 sm:mb-6">
                <div className="relative group">
                  {/* Dual Layer Liquid Glass Effect */}
                  <div className="absolute inset-0 bg-green-50/20 backdrop-blur-sm rounded-full border-[0.25px] border-green-100/30 shadow-sm"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-white/30 to-white/20 rounded-full border-[0px] border-white/20 shadow-md"></div>
                  
                  {/* Main Banner Content */}
                  <div className="relative flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-1.5 sm:py-2 bg-white/60 backdrop-blur-sm rounded-full border border-white/40 shadow-lg overflow-hidden">
                    {/* Torch-like shining effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent w-16 sm:w-20 h-full animate-[shimmer_2s_ease-in-out_infinite]"></div>
                    
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 7L7 17m0-5v5h5" />
                    </svg>
                    <span className="text-gray-800 font-medium text-xs sm:text-sm relative z-10 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Play with your agent here</span>
                  </div>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-xl sm:shadow-2xl bg-white border border-gray-200">
                {/* Section Divided Background for bottom 30% */}
                <div className="absolute bottom-0 left-0 right-0 h-[30%] bg-gradient-to-b from-gray-50 to-gray-100">
                  {/* Section divider lines */}
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
                  <div className="absolute top-1/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
                  <div className="absolute top-2/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
                </div>
                
                {/* Chatbot Content */}
                <div className="relative p-6 sm:p-8 lg:p-12">
                  <div className="text-center mb-8 sm:mb-12">
                    <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal text-gray-900 mb-3 sm:mb-4">
                      Experience Your AI Sales Agent
                    </h2>
                    <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-xl sm:max-w-2xl mx-auto mb-6">
                      This is how your chatbot will look like - ready to engage visitors and convert them into customers
                    </p>
                    
                    {/* Category Chooser Menu */}
                    <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-6">
                      {categories.map((category) => (
                        <button
                          key={category.id}
                          onClick={() => handleCategorySelect(category.id)}
                          className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ease-in-out transform ${
                            selectedCategory === category.id
                              ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg scale-105'
                              : 'bg-white text-blue-600 border border-gray-200 hover:bg-blue-100 hover:scale-105 hover:shadow-md'
                          }`}
                        >
                          <svg
                            className="w-4 h-4 transition-transform duration-300 ease-in-out"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d={category.icon}
                            />
                          </svg>
                          <span className="transition-all duration-300 ease-in-out">{category.id}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  {/* Placeholder for Chatbot */}
                  <div className="bg-gray-50 rounded-xl sm:rounded-2xl p-6 sm:p-8 border border-gray-200">
                    <div className="text-center text-gray-500">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                        <svg className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                      </div>
                      <p className="text-base sm:text-lg font-medium">Chatbot Integration Coming Soon</p>
                      <p className="text-sm sm:text-base mt-2">Your AI sales agent will be embedded here</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Still losing sales to 24-hour response times?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              See how brands using Gotcha.ai convert visitors in real-time
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow duration-200">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-6">
                <Zap className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Convert Technical Questions Into Purchase Decisions</h3>
              <p className="text-gray-600">
                Decode tech specs meaningfully, compare features across models, and address compatibility concerns instantly.
              </p>
            </div>

            <div className="text-center p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow duration-200">
              <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Expert Product Guidance</h3>
              <p className="text-gray-600">
                Explain everyday use cases, guide accessory selection, and recommend based on tech comfort level.
              </p>
            </div>

            <div className="text-center p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow duration-200">
              <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Live Results from Our Brands</h3>
              <p className="text-gray-600">
                Real results for D2C brands with proven conversion rate improvements and customer engagement.
              </p>
            </div>
          </div>

          {/* Results Section */}
          <div className="text-center mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Real Results for D2C Brands</h3>
            <p className="text-lg text-gray-600 mb-12">Average improvements seen across our partner brands</p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">300%</div>
                <div className="text-sm text-gray-600">Conversion Rate Uplift</div>
                <div className="text-xs text-gray-500 mt-1">Average increase across all categories</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">4x</div>
                <div className="text-sm text-gray-600">Customer Base</div>
                <div className="text-xs text-gray-500 mt-1">Expanded reach and engagement</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-600 mb-2">5h</div>
                <div className="text-sm text-gray-600">Saved Daily Per Rep</div>
                <div className="text-xs text-gray-500 mt-1">Automated routine tasks</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-orange-600 mb-2">+10%</div>
                <div className="text-sm text-gray-600">ROAS Improvement</div>
                <div className="text-xs text-gray-500 mt-1">Better return on ad spend</div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-indigo-600 mb-2">+23%</div>
                <div className="text-sm text-gray-600">AOV Growth</div>
                <div className="text-xs text-gray-500 mt-1">Higher average order value</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-pink-600 mb-2">+80%</div>
                <div className="text-sm text-gray-600">Session Duration</div>
                <div className="text-xs text-gray-500 mt-1">More engaged customers</div>
              </div>
            </div>
          </div>

          {/* Testimonials */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-700 mb-4 italic">
                &ldquo;Since implementing Gotcha.ai, our expensive ad traffic finally gets the attention it deserves. The real-time engagement has tripled our conversion rates - it&apos;s like having our best salesperson talk to every single visitor.&rdquo;
              </p>
              <div className="text-sm">
                <div className="font-semibold text-gray-900">Head of E-commerce</div>
                <div className="text-gray-600">Mattress Brand</div>
              </div>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-700 mb-4 italic">
                &ldquo;What impressed me most was how quickly Gotcha.ai picked up our product catalog and brand voice. It&apos;s not just another chatbot - it actually guides customers through complex product decisions just like our in-store experts would.&rdquo;
              </p>
              <div className="text-sm">
                <div className="font-semibold text-gray-900">CTO</div>
                <div className="text-gray-600">EV Brand</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Time to up your D2C game!
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Get your best salesperson now! Expert product guidance for every visitor.
          </p>
          
          <Unauthenticated>
            <SignUpButton mode="modal">
              <button className="bg-white hover:bg-gray-100 text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold inline-flex items-center space-x-2 transition-colors duration-200">
                <span>Book Demo</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </SignUpButton>
          </Unauthenticated>
          
          <Authenticated>
            <Link 
              href="/dashboard"
              className="bg-white hover:bg-gray-100 text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold inline-flex items-center space-x-2 transition-colors duration-200"
            >
              <span>Go to Dashboard</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Authenticated>
        </div>
      </div>
    </div>
  )
}