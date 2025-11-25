'use client'

import { Home, Heart, BookOpen, Target, Music, Wallet, Users, Moon, Sun } from 'lucide-react'

interface SidebarProps {
  currentSection: string
  setCurrentSection: (section: string) => void
  isDarkMode: boolean
  toggleTheme: () => void
}

export default function Sidebar({ currentSection, setCurrentSection, isDarkMode, toggleTheme }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', icon: Home, label: 'لوحة التحكم' },
    { id: 'health', icon: Heart, label: 'الصحة واللياقة' },
    { id: 'education', icon: BookOpen, label: 'التعليم والتطوير' },
    { id: 'productivity', icon: Target, label: 'الإنتاجية' },
    { id: 'entertainment', icon: Music, label: 'الترفيه' },
    { id: 'finance', icon: Wallet, label: 'المالية' },
    { id: 'social', icon: Users, label: 'التواصل الاجتماعي' },
  ]

  return (
    <aside className="fixed right-0 top-0 h-screen w-64 bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 shadow-lg animate-slide-in">
      <div className="p-6">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold gradient-primary bg-clip-text text-transparent">Hamuza</h1>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = currentSection === item.id

            return (
              <button
                key={item.id}
                onClick={() => setCurrentSection(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-lg'
                    : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{item.label}</span>
              </button>
            )
          })}
        </nav>

        <div className="mt-8 p-4 rounded-lg bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-primary-900/20 dark:to-secondary-900/20">
          <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
            منصة متكاملة لحياة متوازنة وصحية
          </p>
        </div>
      </div>
    </aside>
  )
}
