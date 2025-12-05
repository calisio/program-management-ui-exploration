import { EnrollmentStatus } from './types'

export interface Enrollment {
  id: number
  classId: number
  residentId: number
  programId: number
  status: EnrollmentStatus
  enrollmentDate: Date
  completionDate?: Date
  dropReason?: string
  notes?: string
  progressPercentage: number
  finalGrade?: string
  creditsEarned: number
  attendanceRecord: {
    totalSessions: number
    sessionsAttended: number
    excusedAbsences: number
    unexcusedAbsences: number
  }
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface EnrollmentSummary {
  id: number
  classId: number
  residentId: number
  status: EnrollmentStatus
  enrollmentDate: Date
  progressPercentage: number
  attendanceRate: number
  isActive: boolean
}

export interface EnrollmentWithDetails extends Enrollment {
  class: {
    id: number
    name: string
    instructorName: string
    programId: number
    programName: string
  }
  resident: {
    id: number
    firstName: string
    lastName: string
    facilityId: number
    facilityName: string
  }
  recentAttendance: Array<{
    sessionDate: Date
    status: string
    notes?: string
  }>
}

export interface EnrollmentStatusRule {
  classStatus: string
  allowedStatuses: EnrollmentStatus[]
  defaultStatus: EnrollmentStatus
}

export interface EnrollmentMetrics {
  totalEnrollments: number
  activeEnrollments: number
  completedEnrollments: number
  droppedEnrollments: number
  averageCompletionRate: number
  averageAttendanceRate: number
}