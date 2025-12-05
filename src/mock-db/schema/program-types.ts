import { ProgType } from './types'

export interface ProgramType {
  program_type: ProgType
  program_id: number
}

// Primary key is composite: (program_type, program_id)
export interface ProgramTypeKey {
  program_type: ProgType
  program_id: number
}

// Type for creating new program type associations
export interface CreateProgramType {
  program_id: number
  program_type: ProgType
}
