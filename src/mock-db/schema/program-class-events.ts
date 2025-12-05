import { Timestamps } from './types'

export interface ProgramClassEvent extends Timestamps {
  id: number
  class_id: number
  duration: string // e.g., "2h"
  recurrence_rule: string // RFC 5545 format
  room: string // default "TBD"
}

export interface ProgramClassEventSummary {
  id: number
  class_id: number
  duration: string
  room: string
  next_occurrence?: Date
}

export interface ProgramClassEventWithDetails extends ProgramClassEvent {
  class: {
    id: number
    name: string
    program_id: number
    facility_id: number
    instructor_name: string
  }
  overrides: ProgramClassEventOverride[]
  attendance_records: ProgramClassEventAttendance[]
  attendance_summary: {
    total_enrolled: number
    present_count: number
    absent_excused_count: number
    absent_unexcused_count: number
  }
}

// Forward declarations to avoid circular dependencies
export interface ProgramClassEventOverride {
  event_id: number
  is_cancelled: boolean
  room: string
  reason?: string
}

export interface ProgramClassEventAttendance {
  event_id: number
  user_id: number
  date: string
  attendance_status: string
}
