import { setupWorker } from 'msw/browser'
import { handlers } from './handlers'

// Set up Mock Service Worker for browser environment
export const worker = setupWorker(...handlers)