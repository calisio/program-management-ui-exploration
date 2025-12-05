import { FundingType, Timestamps, UserTracking, SoftDelete, ProgType, CreditType } from './types'

export interface Program extends Timestamps, UserTracking, SoftDelete {
  id: number
  name: string
  description: string
  funding_type: FundingType
  is_active: boolean
}

export interface ProgramSummary {
  id: number
  name: string
  funding_type: FundingType
  is_active: boolean
}

export interface ProgramWithDetails extends Program {
  program_types: ProgType[]
  credit_types: CreditType[]
  facilities: FacilityProgram[]
  class_count: number
  active_class_count: number
  total_enrollments: number
}

// Forward declaration to avoid circular dependencies
export interface FacilityProgram {
  facility_id: number
  program_id: number
  program_owner: string
}
