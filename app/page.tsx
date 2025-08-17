'use client'

import Link from 'next/link'
import { Authenticated, Unauthenticated } from 'convex/react'
import { UserButton, SignUpButton } from '@clerk/nextjs'
import { ArrowRight, CheckCircle, Shield, Zap, Users } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Real-Time AI Sales Agent
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Your Best Salesperson</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Our AI sales agents understand your business, engage with your customers, and guide them to purchase 24/7. 
              Infinitely scaled expert product guidance for every visitor.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Unauthenticated>
                <SignUpButton mode="modal">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold flex items-center justify-center space-x-2 transition-colors duration-200">
                    <span>Book Demo</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </SignUpButton>
                <Link 
                  href="/hero-video"
                  className="border border-gray-300 hover:border-gray-400 text-gray-700 px-8 py-4 rounded-lg text-lg font-semibold transition-colors duration-200"
                >
                  Hero Video
                </Link>
              </Unauthenticated>
              
              <Authenticated>
                <div className="flex items-center space-x-4">
                  <UserButton />
                  <Link 
                    href="/dashboard"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold flex items-center space-x-2 transition-colors duration-200"
                  >
                    <span>Go to Dashboard</span>
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </Authenticated>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-gray-500 mb-16">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>300% Conversion Rate Uplift</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4 text-blue-500" />
                <span>24/7 Customer Engagement</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4 text-purple-500" />
                <span>Real-time Sales Automation</span>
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