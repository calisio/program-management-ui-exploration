import React from 'react'
import { Outlet } from 'react-router-dom'

export const AppLayout = () => {
  return (
    <div className="min-h-screen bg-base-200">
      <div className="flex">
        {/* Sidebar will be added in later task groups */}
        <aside className="w-48 bg-base-100 min-h-screen border-r border-base-300">
          <div className="p-4">
            <h2 className="text-lg font-bold text-base-content">Program Management</h2>
          </div>
        </aside>

        {/* Main content area */}
        <main className="flex-1">
          {/* Header will be added in later task groups */}
          <header className="bg-base-100 border-b border-base-300 h-16 flex items-center px-6">
            <h1 className="text-xl font-semibold text-base-content">Dashboard</h1>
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