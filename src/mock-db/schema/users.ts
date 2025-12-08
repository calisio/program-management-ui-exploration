import { Timestamps, SoftDelete } from './types'

export type UserRole = 'system_admin' | 'facility_admin' | 'department_admin' | 'student'

export interface User extends Timestamps, SoftDelete {
  id: number
  username: string
  name_first: string
  name_last: string
  email: string
  role: UserRole
  facility_id?: number
  doc_id?: string
  deactivated_at?: Date
}

export interface UserSummary {
  id: number
  username: string
  name_first: string
  name_last: string
  email: string
  role: UserRole
  facility_id?: number
}

export type UserWithDetails = User

export interface CreateUser {
  username: string
  name_first: string
  name_last: string
  email: string
  role: UserRole
  facility_id?: number
  doc_id?: string
}

// Resident-specific helper type (students with facility assignments)
export interface Resident extends User {
  role: 'student'
  facility_id: number
  doc_id: string
}

export interface ResidentSummary {
  id: number
  name_first: string
  name_last: string
  doc_id: string
  facility_id: number
}