import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import {
  ChartBarIcon,
  CalendarIcon,
  BookOpenIcon,
  UsersIcon,
  CogIcon,
} from '@heroicons/react/24/outline'
import { useUserRole } from '@/contexts/UserRoleContext'

interface NavItem {
  path: string
  label: string
  icon: React.ComponentType<{ className?: string }>
  requiredRole?: 'Department Admin' | 'Facility Admin' | 'both'
}

export const Navigation = () => {
  const location = useLocation()
  const { userRole } = useUserRole()

  // Navigation items configuration - Classes prioritized for daily operations
  const navItems: NavItem[] = [
    {
      path: '/dashboard',
      label: 'Dashboard',
      icon: ChartBarIcon,
      requiredRole: 'both',
    },
    {
      path: '/classes',
      label: 'Classes',
      icon: CalendarIcon,
      requiredRole: 'both',
    },
    {
      path: '/programs',
      label: 'Programs',
      icon: BookOpenIcon,
      requiredRole: 'both',
    },
    {
      path: '/residents',
      label: 'Residents',
      icon: UsersIcon,
      requiredRole: 'both',
    },
    {
      path: '/settings',
      label: 'Settings',
      icon: CogIcon,
      requiredRole: 'both',
    },
  ]

  // Filter nav items based on user role
  const filteredNavItems = navItems.filter((item) => {
    if (item.requiredRole === 'both') return true
    return item.requiredRole === userRole
  })

  // Check if a path is active
  const isActivePath = (path: string) => {
    if (path === '/dashboard') {
      return location.pathname === '/' || location.pathname === '/dashboard'
    }
    return location.pathname === path
  }

  return (
    <nav className="space-y-1">
      {filteredNavItems.map((item) => {
        const isActive = isActivePath(item.path)
        const IconComponent = item.icon

        return (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive: linkActive }) =>
              `flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                linkActive || isActive
                  ? 'bg-primary text-primary-content'
                  : 'text-base-content/70 hover:text-base-content hover:bg-base-200'
              }`
            }
          >
            <IconComponent className="w-5 h-5 flex-shrink-0" />
            <span>{item.label}</span>

            {/* Active indicator */}
            {(isActive || location.pathname === item.path) && (
              <div className="ml-auto w-1 h-4 bg-primary-content rounded-full"></div>
            )}
          </NavLink>
        )
      })}
    </nav>
  )
}
