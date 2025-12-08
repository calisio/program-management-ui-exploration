import React from 'react'
import { Outlet } from 'react-router-dom'
import { useUserRole } from '@/contexts/UserRoleContext'
import { Navigation } from './Navigation'

export const AppLayout = () => {
  const { userRole, switchRole, isLoading } = useUserRole()

  if (isLoading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <div className="loading loading-spinner loading-lg"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-base-200">
      <div className="flex">
        {/* Sidebar with navigation */}
        <aside className="w-48 bg-base-100 min-h-screen border-r border-base-300">
          <div className="p-4">
            <h2 className="text-lg font-bold text-base-content mb-6">Program Management</h2>

            {/* Navigation menu */}
            <Navigation />

            {/* Role display for testing */}
            <div className="mt-6 p-3 bg-primary/10 rounded-lg border border-primary/20">
              <p className="text-xs font-semibold text-primary mb-2">Current Role:</p>
              <p className="text-sm font-bold text-primary">{userRole}</p>
              <div className="mt-3 space-y-1">
                <button
                  onClick={() => switchRole('Department Admin')}
                  className={`btn btn-xs w-full ${
                    userRole === 'Department Admin' ? 'btn-primary' : 'btn-ghost'
                  }`}
                >
                  Dept Admin
                </button>
                <button
                  onClick={() => switchRole('Facility Admin')}
                  className={`btn btn-xs w-full ${
                    userRole === 'Facility Admin' ? 'btn-primary' : 'btn-ghost'
                  }`}
                >
                  Facility Admin
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* Main content area */}
        <main className="flex-1">
          {/* Header will be added in later task groups */}
          <header className="bg-base-100 border-b border-base-300 h-16 flex items-center justify-between px-6">
            <h1 className="text-xl font-semibold text-base-content">Program Management Hub</h1>

            {/* Role indicator in header */}
            <div className="flex items-center space-x-3">
              <div className="text-right">
                <p className="text-xs text-base-content/60">Logged in as:</p>
                <p className="text-sm font-semibold text-base-content">{userRole}</p>
              </div>
              <div
                className={`w-3 h-3 rounded-full ${
                  userRole === 'Department Admin' ? 'bg-success' : 'bg-warning'
                }`}
              ></div>
            </div>
          </header>

          {/* Page content */}
          <div className="p-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
