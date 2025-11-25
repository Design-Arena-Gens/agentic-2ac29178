'use client'

import { useState } from 'react'
import Sidebar from '@/components/Sidebar'
import Dashboard from '@/components/Dashboard'
import Health from '@/components/Health'
import Education from '@/components/Education'
import Productivity from '@/components/Productivity'
import Entertainment from '@/components/Entertainment'
import Finance from '@/components/Finance'
import Social from '@/components/Social'

export default function Home() {
  const [currentSection, setCurrentSection] = useState('dashboard')
  const [isDarkMode, setIsDarkMode] = useState(false)

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode)
    document.documentElement.classList.toggle('dark')
  }

  const renderSection = () => {
    switch (currentSection) {
      case 'dashboard':
        return <Dashboard />
      case 'health':
        return <Health />
      case 'education':
        return <Education />
      case 'productivity':
        return <Productivity />
      case 'entertainment':
        return <Entertainment />
      case 'finance':
        return <Finance />
      case 'social':
        return <Social />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar
        currentSection={currentSection}
        setCurrentSection={setCurrentSection}
        isDarkMode={isDarkMode}
        toggleTheme={toggleTheme}
      />
      <main className="flex-1 mr-64 p-8">
        <div className="animate-fade-in">
          {renderSection()}
        </div>
      </main>
    </div>
  )
}
