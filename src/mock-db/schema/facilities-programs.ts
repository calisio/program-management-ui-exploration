import { Timestamps, SoftDelete } from './types'

export interface FacilityProgram extends Timestamps, SoftDelete {
  facility_id: number
  program_id: number
  program_owner: string
}

// Primary key is composite: (facility_id, program_id)
export interface FacilityProgramKey {
  facility_id: number
  program_id: number
}

// Type for creating new facility-program associations
export interface CreateFacilityProgram {
  facility_id: number
  program_id: number
  program_owner: string
}
