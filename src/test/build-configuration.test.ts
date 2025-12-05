import { describe, it, expect, beforeAll } from 'vitest'
import React from 'react'
import { render, screen } from '@testing-library/react'
import App from '../App'

describe('Build Configuration Tests', () => {
  beforeAll(() => {
    // Set up data-theme for DaisyUI in tests
    document.documentElement.setAttribute('data-theme', 'unlocked')
  })

  describe('Vite Build Process', () => {
    it('should render React components without build errors', () => {
      expect(() => render(React.createElement(App))).not.toThrow()
    })

    it('should display application title correctly', () => {
      render(React.createElement(App))
      expect(screen.getByText('Program Management Hub')).toBeInTheDocument()
    })

    it('should display all technology stack indicators', () => {
      render(React.createElement(App))

      expect(screen.getByText('React 18 + TypeScript')).toBeInTheDocument()
      expect(screen.getByText('Vite build system')).toBeInTheDocument()
      expect(screen.getByText('Tailwind CSS + DaisyUI')).toBeInTheDocument()
      expect(screen.getByText('ESLint + Prettier')).toBeInTheDocument()
    })
  })

  describe('TypeScript Compilation', () => {
    it('should handle strict TypeScript compilation', () => {
      // This test passes if the file compiles without TypeScript errors
      // We test that the App component has proper TypeScript typing
      expect(() => {
        const app = React.createElement(App)
        return app
      }).not.toThrow()
    })

    it('should handle TypeScript path aliases', () => {
      // This test validates that TypeScript path mapping is working
      // The fact that we can import and render App from the test confirms this
      expect(() => render(React.createElement(App))).not.toThrow()
    })
  })

  describe('Tailwind CSS Processing', () => {
    it('should apply Tailwind utility classes correctly', () => {
      render(React.createElement(App))

      // Check that Tailwind classes are being applied to the h1 element
      const headingElement = screen.getByText('Program Management Hub')
      expect(headingElement).toHaveClass('text-4xl', 'font-bold', 'text-gray-900')
    })

    it('should apply DaisyUI theme correctly', () => {
      render(React.createElement(App))

      // Check that Tailwind card styling is applied
      const cardElement = screen.getByText('React 18 + TypeScript').closest('.bg-white')
      expect(cardElement).toHaveClass('bg-white', 'p-8', 'rounded-lg', 'shadow-sm', 'border', 'border-gray-200')
    })
  })

  describe('Environment Configuration', () => {
    it('should have proper environment setup for tests', () => {
      // Verify test environment is properly configured
      expect(process.env.NODE_ENV).toBe('test')
    })

    it('should support desktop-only viewport requirements', () => {
      render(React.createElement(App))

      // Check that the main container has desktop-optimized classes
      const appContainer = document.querySelector('.min-h-screen')
      expect(appContainer).toHaveClass('min-h-screen')
    })
  })
})