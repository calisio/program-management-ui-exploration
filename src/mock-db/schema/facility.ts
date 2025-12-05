import { PerformanceLevel } from './types'

export interface Facility {
  id: number
  name: string
  description?: string
  capacity: number
  currentEnrollment: number
  performanceLevel: PerformanceLevel
  address: string
  city: string
  state: string
  zipCode: string
  phone?: string
  email?: string
  directorName?: string
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface FacilitySummary {
  id: number
  name: string
  capacity: number
  currentEnrollment: number
  performanceLevel: PerformanceLevel
  isActive: boolean
}

export interface FacilityWithStats extends Facility {
  programCount: number
  classCount: number
  residentCount: number
  averageAttendance: number
  atRiskResidentCount: number
}