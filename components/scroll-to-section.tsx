'use client'

import React from 'react'

interface ScrollToSectionProps {
  sectionId: string
  children: React.ReactNode
  className?: string
}

export function ScrollToSection({ sectionId, children, className }: ScrollToSectionProps) {
  const handleClick = () => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div onClick={handleClick} className={className}>
      {children}
    </div>
  )
}
