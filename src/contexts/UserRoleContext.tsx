import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'

// User role types based on the mock API structure
export type UserRole = 'Department Admin' | 'Facility Admin'

// User role interface matching the mock API response
export interface UserInfo {
  id: number
  email: string
  role: UserRole
  permissions: string[]
  facility?: string
}

// Context interface
interface UserRoleContextType {
  userRole: UserRole
  userInfo: UserInfo | null
  switchRole: (role: UserRole) => void
  isLoading: boolean
}

// Create context with default values
const UserRoleContext = createContext<UserRoleContextType | undefined>(undefined)

// Provider props
interface UserRoleProviderProps {
  children: ReactNode
}

// Role permissions based on mock API
const getRolePermissions = (role: UserRole): string[] => {
  switch (role) {
    case 'Department Admin':
      return ['view_all_facilities', 'manage_programs', 'manage_users', 'view_reports']
    case 'Facility Admin':
      return ['view_assigned_facility', 'manage_programs', 'view_residents']
    default:
      return []
  }
}

// Get facility based on role
const getRoleFacility = (role: UserRole): string | undefined => {
  switch (role) {
    case 'Facility Admin':
      return 'Facility A' // Default facility for demo
    case 'Department Admin':
      return undefined // Department admins see all facilities
    default:
      return undefined
  }
}

// User role provider component
export const UserRoleProvider: React.FC<UserRoleProviderProps> = ({ children }) => {
  const [userRole, setUserRole] = useState<UserRole>('Department Admin')
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Initialize with default role
  useEffect(() => {
    // Simulate brief loading state for realism
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 100)
    return () => clearTimeout(timer)
  }, [])

  // Update userInfo when userRole changes
  useEffect(() => {
    const newUserInfo: UserInfo = {
      id: 1,
      email: 'admin@example.com',
      role: userRole,
      permissions: getRolePermissions(userRole),
      facility: getRoleFacility(userRole),
    }
    setUserInfo(newUserInfo)
  }, [userRole])

  // Switch role
  const switchRole = (role: UserRole) => {
    setUserRole(role)
  }

  // Context value
  const value: UserRoleContextType = {
    userRole,
    userInfo,
    switchRole,
    isLoading,
  }

  return <UserRoleContext.Provider value={value}>{children}</UserRoleContext.Provider>
}

// Custom hook to use the user role context
export const useUserRole = (): UserRoleContextType => {
  const context = useContext(UserRoleContext)
  if (context === undefined) {
    throw new Error('useUserRole must be used within a UserRoleProvider')
  }
  return context
}

// Helper hook to check if user has specific permission
export const useHasPermission = (permission: string): boolean => {
  const { userInfo } = useUserRole()
  return userInfo?.permissions.includes(permission) ?? false
}

// Helper hook to check if user is Department Admin
export const useIsDepartmentAdmin = (): boolean => {
  const { userRole } = useUserRole()
  return userRole === 'Department Admin'
}

// Helper hook to check if user is Facility Admin
export const useIsFacilityAdmin = (): boolean => {
  const { userRole } = useUserRole()
  return userRole === 'Facility Admin'
}
