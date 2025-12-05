import { ProgramEnrollmentStatus, Timestamps } from './types'

export interface ProgramClassEnrollment extends Timestamps {
  class_id: number
  user_id: number
  enrollment_status: ProgramEnrollmentStatus
  change_reason?: string
  enrolled_at?: Date
  enrollment_ended_at?: Date
}

export interface ProgramClassEnrollmentSummary {
  class_id: number
  user_id: number
  enrollment_status: ProgramEnrollmentStatus
  enrolled_at?: Date
}

export interface ProgramClassEnrollmentWithDetails extends ProgramClassEnrollment {
  class: {
    id: number
    name: string
    program_id: number
    facility_id: number
    status: string
  }
  user: {
    id: number
    first_name: string
    last_name: string
  }
  attendance_summary: {
    total_events: number
    present_count: number
    absent_excused_count: number
    absent_unexcused_count: number
    attendance_rate: number
  }
}
