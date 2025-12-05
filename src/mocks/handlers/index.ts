import { rest } from 'msw'
import { facilitiesHandlers } from './facilities'
import { programsHandlers } from './programs'
import { residentsHandlers } from './residents'
import { classesHandlers } from './classes'
import { systemHandlers } from './system'

// Combine all API handlers
export const handlers = [
  // System and health check endpoints
  ...systemHandlers,

  // Facility-related endpoints
  ...facilitiesHandlers,

  // Program-related endpoints
  ...programsHandlers,

  // Resident-related endpoints
  ...residentsHandlers,

  // Class-related endpoints
  ...classesHandlers,
]