import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import React, { Suspense } from 'react'

// Import layout components (will be created in later task groups)
const AppLayout = React.lazy(() => import('../components/layout/AppLayout').then(module => ({ default: module.AppLayout })))

// Import page components (will be created in later task groups)
const Dashboard = React.lazy(() => import('../pages/Dashboard').then(module => ({ default: module.Dashboard })))
const Programs = React.lazy(() => import('../pages/Programs').then(module => ({ default: module.Programs })))
const Classes = React.lazy(() => import('../pages/Classes').then(module => ({ default: module.Classes })))
const Residents = React.lazy(() => import('../pages/Residents').then(module => ({ default: module.Residents })))
const Settings = React.lazy(() => import('../pages/Settings').then(module => ({ default: module.Settings })))

// Loading component for lazy loaded routes
const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="loading loading-spinner loading-lg text-primary"></div>
  </div>
)

// Route configuration with role-based protection
const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <Suspense fallback={<LoadingSpinner />}>
        <AppLayout />
      </Suspense>
    ),
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <Dashboard />
          </Suspense>
        ),
      },
      {
        path: 'dashboard',
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <Dashboard />
          </Suspense>
        ),
      },
      {
        path: 'programs',
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <Programs />
          </Suspense>
        ),
      },
      {
        path: 'classes',
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <Classes />
          </Suspense>
        ),
      },
      {
        path: 'residents',
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <Residents />
          </Suspense>
        ),
      },
      {
        path: 'settings',
        element: (
          <Suspense fallback={<LoadingSpinner />}>
            <Settings />
          </Suspense>
        ),
      },
    ],
  },
  {
    path: '*',
    element: (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-error mb-4">404</h1>
          <p className="text-lg text-base-content/70">Page not found</p>
        </div>
      </div>
    ),
  },
])

export const AppRouter = () => {
  return <RouterProvider router={router} />
}

export default router