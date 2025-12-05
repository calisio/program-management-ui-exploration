import { ClassStatus, RecurrencePattern } from './types'

export interface Class {
  id: number
  programId: number
  name: string
  description: string
  instructorName: string
  instructorEmail?: string
  location: string
  maxCapacity: number
  currentEnrollments: number
  status: ClassStatus
  startDate: Date
  endDate: Date
  schedule: {
    dayOfWeek: number // 0-6 (Sunday-Saturday)
    startTime: string // HH:MM format
    endTime: string // HH:MM format
  }
  recurrencePattern: RecurrencePattern
  totalSessions: number
  completedSessions: number
  materials: string[]
  prerequisites?: string[]
  learningObjectives: string[]
  assessmentMethod?: string
  passingScore?: number
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface ClassSummary {
  id: number
  programId: number
  name: string
  instructorName: string
  status: ClassStatus
  maxCapacity: number
  currentEnrollments: number
  startDate: Date
  endDate: Date
  isActive: boolean
}

export interface ClassWithStats extends Class {
  program: {
    id: number
    name: string
  }
  enrollments: Array<{
    residentId: number
    residentName: string
    status: string
    enrollmentDate: Date
  }>
  attendanceSummary: {
    totalSessions: number
    averageAttendance: number
    completionRate: number
  }
  upcomingSession?: {
    date: Date
    startTime: string
    location: string
  }
}