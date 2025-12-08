import { Timestamps, SoftDelete } from './types'

export interface Facility extends Timestamps, SoftDelete {
  id: number
  name: string
}

export interface FacilitySummary {
  id: number
  name: string
}

export type FacilityWithDetails = Facility

export interface CreateFacility {
  name: string
}