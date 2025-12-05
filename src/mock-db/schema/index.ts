// Export all types and enums
export * from './types'

// Export all entity interfaces
export * from './facility'
export * from './program'
export * from './resident'
export * from './class'
export * from './enrollment'
export * from './attendance'

// Re-export commonly used interfaces for convenience
export type {
  Facility,
  FacilitySummary,
  FacilityWithStats
} from './facility'

export type {
  Program,
  ProgramSummary,
  ProgramWithStats,
  ProgramTypeDefinition,
  CreditTypeDefinition
} from './program'

export type {
  Resident,
  ResidentSummary,
  ResidentWithDetails
} from './resident'

export type {
  Class,
  ClassSummary,
  ClassWithStats
} from './class'

export type {
  Enrollment,
  EnrollmentSummary,
  EnrollmentWithDetails,
  EnrollmentStatusRule,
  EnrollmentMetrics
} from './enrollment'

export type {
  Attendance,
  AttendanceSummary,
  AttendanceWithDetails,
  ClassEvent,
  AttendanceMetrics,
  FacilityAttendanceSummary
} from './attendance'