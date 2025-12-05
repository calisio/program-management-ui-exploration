import { ClassStatus, Timestamps, UserTracking, SoftDelete } from './types'

export interface ProgramClass extends Timestamps, UserTracking, SoftDelete {
  id: number
  program_id: number
  facility_id: number
  capacity: bigint
  name: string
  instructor_name: string
  description: string
  status: ClassStatus
  start_dt: Date
  end_dt?: Date
  credit_hours?: bigint
}

export interface ProgramClassSummary {
  id: number
  program_id: number
  facility_id: number
  name: string
  instructor_name: string
  status: ClassStatus
  start_dt: Date
  end_dt?: Date
  capacity: bigint
  current_enrollments: number
}

export interface ProgramClassWithDetails extends ProgramClass {
  program: {
    id: number
    name: string
    description: string
  }
  facility: {
    id: number
    name: string
  }
  enrollments: ProgramClassEnrollment[]
  events: ProgramClassEvent[]
  enrollment_count: number
  active_enrollment_count: number
  completion_rate: number
}

// Forward declarations to avoid circular dependencies
export interface ProgramClassEnrollment {
  class_id: number
  user_id: number
  enrollment_status: string
  enrolled_at?: Date
}

export interface ProgramClassEvent {
  id: number
  class_id: number
  duration: string
  recurrence_rule: string
  room: string
}
