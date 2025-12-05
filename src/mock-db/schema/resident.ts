export interface Resident {
  id: number
  firstName: string
  lastName: string
  middleName?: string
  dateOfBirth: Date
  facilityId: number
  housingUnit?: string
  cellNumber?: string
  enrollmentDate: Date
  expectedReleaseDate?: Date
  atRisk: boolean
  totalAbsences: number
  unexcusedAbsences: number
  completedPrograms: number
  currentEnrollments: number
  emergencyContactName?: string
  emergencyContactPhone?: string
  medicalRestrictions?: string[]
  specialNeeds?: string[]
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface ResidentSummary {
  id: number
  firstName: string
  lastName: string
  facilityId: number
  atRisk: boolean
  currentEnrollments: number
  completedPrograms: number
  isActive: boolean
}

export interface ResidentWithDetails extends Resident {
  facility: {
    id: number
    name: string
  }
  enrollments: Array<{
    id: number
    programId: number
    programName: string
    status: string
    enrollmentDate: Date
  }>
  attendanceSummary: {
    totalClasses: number
    presentCount: number
    absentExcusedCount: number
    absentUnexcusedCount: number
    attendanceRate: number
  }
}