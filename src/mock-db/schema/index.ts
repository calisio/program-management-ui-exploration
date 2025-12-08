// Export all types and enums
export * from './types'

// Export all entity interfaces from the actual UnlockEd product
export * from './facilities'
export * from './users'
export * from './programs'
export * from './program-types'
export * from './program-credit-types'
export * from './facilities-programs'
export * from './program-classes'
export * from './program-class-enrollments'
export * from './program-class-events'
export * from './program-class-event-overrides'
export * from './program-class-event-attendance'
export * from './program-completions'
export * from './program-classes-history'

// Re-export commonly used interfaces for convenience
export type { Facility, FacilitySummary, FacilityWithDetails, CreateFacility } from './facilities'

export type {
  User,
  UserSummary,
  UserWithDetails,
  CreateUser,
  UserRole,
  Resident,
  ResidentSummary
} from './users'

export type { Program, ProgramSummary, ProgramWithDetails } from './programs'

export type { ProgramType, ProgramTypeKey, CreateProgramType } from './program-types'

export type {
  ProgramCreditType,
  ProgramCreditTypeKey,
  CreateProgramCreditType,
} from './program-credit-types'

export type {
  FacilityProgram,
  FacilityProgramKey,
  CreateFacilityProgram,
} from './facilities-programs'

export type { ProgramClass, ProgramClassSummary, ProgramClassWithDetails } from './program-classes'

export type {
  ProgramClassEnrollment,
  ProgramClassEnrollmentSummary,
  ProgramClassEnrollmentWithDetails,
} from './program-class-enrollments'

export type {
  ProgramClassEvent,
  ProgramClassEventSummary,
  ProgramClassEventWithDetails,
} from './program-class-events'

export type {
  ProgramClassEventOverride,
  ProgramClassEventOverrideSummary,
  ProgramClassEventOverrideWithDetails,
} from './program-class-event-overrides'

export type {
  ProgramClassEventAttendance,
  ProgramClassEventAttendanceKey,
  ProgramClassEventAttendanceSummary,
  ProgramClassEventAttendanceWithDetails,
} from './program-class-event-attendance'

export type {
  ProgramCompletion,
  ProgramCompletionSummary,
  ProgramCompletionWithDetails,
} from './program-completions'

export type {
  ProgramClassesHistory,
  ProgramClassesHistorySummary,
  ProgramClassesHistoryWithDetails,
} from './program-classes-history'
