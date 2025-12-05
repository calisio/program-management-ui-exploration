import { CreditType } from './types'

export interface ProgramCreditType {
  credit_type: CreditType
  program_id: number
}

// Primary key is composite: (credit_type, program_id)
export interface ProgramCreditTypeKey {
  credit_type: CreditType
  program_id: number
}

// Type for creating new program credit type associations
export interface CreateProgramCreditType {
  program_id: number
  credit_type: CreditType
}
