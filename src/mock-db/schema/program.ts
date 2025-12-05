import { ProgramType, CreditType } from './types'

export interface Program {
  id: number
  name: string
  description: string
  programType: ProgramType[]
  creditTypes: CreditType[]
  capacity: number
  currentEnrollments: number
  durationWeeks: number
  isActive: boolean
  prerequisites?: string[]
  learningObjectives: string[]
  materials: string[]
  instructorName?: string
  instructorContact?: string
  schedule: string
  location?: string
  createdAt: Date
  updatedAt: Date
}

export interface ProgramSummary {
  id: number
  name: string
  programType: ProgramType[]
  capacity: number
  currentEnrollments: number
  isActive: boolean
  durationWeeks: number
}

export interface ProgramWithStats extends Program {
  facilityCount: number
  classCount: number
  residentCount: number
  averageAttendance: number
  completionRate: number
}

export interface ProgramTypeDefinition {
  id: ProgramType
  name: string
  description: string
  color: string
  icon?: string
}

export interface CreditTypeDefinition {
  id: CreditType
  name: string
  description: string
  value: number
  unit: string
}