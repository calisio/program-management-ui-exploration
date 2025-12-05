import { Attendance, Timestamps } from './types'

export interface ProgramClassEventAttendance extends Timestamps {
  event_id: number
  user_id: number
  date: string // YYYY-MM-DD format
  attendance_status: Attendance
  note?: string
}

// Unique index on (event_id, user_id, date)
export interface ProgramClassEventAttendanceKey {
  event_id: number
  user_id: number
  date: string
}

export interface ProgramClassEventAttendanceSummary {
  event_id: number
  user_id: number
  date: string
  attendance_status: Attendance
}

export interface ProgramClassEventAttendanceWithDetails extends ProgramClassEventAttendance {
  event: {
    id: number
    class_id: number
    duration: string
    room: string
  }
  class: {
    id: number
    name: string
    program_id: number
    facility_id: number
  }
  user: {
    id: number
    first_name: string
    last_name: string
  }
  enrollment: {
    class_id: number
    user_id: number
    enrollment_status: string
  }
}
