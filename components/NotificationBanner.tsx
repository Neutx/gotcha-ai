'use client'

import React from 'react'

interface NotificationBannerProps {
  text: string
  buttonText?: string
  onButtonClick?: () => void
}

export default function NotificationBanner({ 
  text, 
  buttonText = "Chat Now", 
  onButtonClick 
}: NotificationBannerProps) {
  return (
    <div className="flex justify-start mb-6 pt-8">
      <div className="relative group">
        {/* Dual Layer Liquid Glass Effect */}
        <div className="absolute inset-0 bg-green-50/20 backdrop-blur-sm rounded-full border-[0.25px] border-green-100/30 shadow-sm"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-white/30 to-white/20 rounded-full border-[0px] border-white/20 shadow-sm"></div>
        
        {/* Main Banner Content */}
        <div className="relative flex items-center justify-between gap-3 sm:gap-4 px-3 sm:px-4 py-1 sm:py-1.5 bg-white/60 backdrop-blur-sm rounded-full border border-white/40 shadow-sm overflow-hidden">
          {/* Torch-like shining effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent w-16 sm:w-20 h-full animate-[shimmer_2s_ease-in-out_infinite]"></div>
          
          <span className="text-gray-800 font-medium text-xs sm:text-sm relative z-10">{text}</span>
          {buttonText && (
            <button 
              onClick={onButtonClick}
              className="px-2 sm:px-3 py-0.5 sm:py-1 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-full text-xs font-medium text-gray-700 hover:bg-white/90 hover:border-gray-300 transition-all duration-200 shadow-sm hover:shadow-md relative z-10 flex items-center gap-1 sm:gap-1.5"
            >
              {buttonText === "Online" && (
                <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-green-500 rounded-full"></div>
              )}
              {buttonText}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
