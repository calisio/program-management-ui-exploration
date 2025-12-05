import { Timestamps } from './types'

export interface ProgramClassEventOverride extends Timestamps {
  event_id: number
  duration: string
  override_rrule: string
  class_id: number // Virtual field pointing to class
  is_cancelled: boolean
  room: string
  reason?: string
  linked_override_event_id?: number // Self-referencing foreign key
}

export interface ProgramClassEventOverrideSummary {
  event_id: number
  is_cancelled: boolean
  room: string
  reason?: string
  override_date: Date
}

export interface ProgramClassEventOverrideWithDetails extends ProgramClassEventOverride {
  event: {
    id: number
    class_id: number
    duration: string
    recurrence_rule: string
    room: string
  }
  class: {
    id: number
    name: string
    program_id: number
    facility_id: number
  }
  linked_override?: ProgramClassEventOverride
}
