import { setupServer } from 'msw/node'
import { handlers } from './handlers'

// Set up Mock Service Worker for Node.js environment (testing)
export const server = setupServer(...handlers)