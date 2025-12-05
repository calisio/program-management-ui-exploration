import { Timestamps } from './types'

export interface ProgramCompletion extends Timestamps {
  user_id: number
  program_class_id: number
  program_id: number
  facility_name: string
  program_name: string
  program_class_name: string
  credit_type: string
  admin_email: string
  program_owner: string
  program_class_start_dt: Date
  enrolled_on_dt: Date
}

export interface ProgramCompletionSummary {
  user_id: number
  program_name: string
  facility_name: string
  completion_date: Date
  credit_type: string
}

export interface ProgramCompletionWithDetails extends ProgramCompletion {
  user: {
    id: number
    first_name: string
    last_name: string
  }
  program: {
    id: number
    name: string
    description: string
  }
  program_class: {
    id: number
    name: string
    instructor_name: string
  }
}
