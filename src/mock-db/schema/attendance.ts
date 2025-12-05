import { AttendanceStatus } from './types'

export interface Attendance {
  id: number
  classId: number
  residentId: number
  enrollmentId: number
  sessionDate: Date
  sessionStartTime: string
  status: AttendanceStatus
  arrivalTime?: string
  departureTime?: string
  notes?: string
  instructorId?: number
  instructorName?: string
  makeupSession?: boolean
  makeupDate?: Date
  createdAt: Date
  updatedAt: Date
}

export interface AttendanceSummary {
  id: number
  classId: number
  residentId: number
  sessionDate: Date
  status: AttendanceStatus
  makeupSession: boolean
}

export interface AttendanceWithDetails extends Attendance {
  class: {
    id: number
    name: string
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
  enrollment: {
    id: number
    status: string
    enrollmentDate: Date
  }
}

export interface ClassEvent {
  id: number
  classId: number
  date: Date
  startTime: string
  endTime: string
  location: string
  instructorId?: number
  instructorName?: string
  sessionNotes?: string
  isCancelled: boolean
  cancelReason?: string
  makeupDate?: Date
  createdAt: Date
  updatedAt: Date
}

export interface AttendanceMetrics {
  totalSessions: number
  sessionsAttended: number
  sessionsMissed: number
  excusedAbsences: number
  unexcusedAbsences: number
  attendanceRate: number
  consecutiveAbsences: number
  atRiskThreshold: number
  isAtRisk: boolean
}

export interface FacilityAttendanceSummary {
  facilityId: number
  facilityName: string
  totalResidents: number
  activeEnrollments: number
  totalAttendanceRecords: number
  presentCount: number
  absentExcusedCount: number
  absentUnexcusedCount: number
  overallAttendanceRate: number
  atRiskResidents: number
}