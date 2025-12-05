// Funding Types for Programs (from backend/src/models/program.go)
export enum FundingType {
  FEDERAL_GRANTS = 'Federal_Grants',
  STATE_GRANTS = 'State_Grants',
  NONPROFIT_ORGANIZATIONS = 'Nonprofit_Organizations',
  EDUCATIONAL_GRANTS = 'Educational_Grants',
  INMATE_WELFARE_FUNDS = 'Inmate_Welfare_Funds',
  OTHER = 'Other',
}

// Program Types (from backend/src/models/program.go)
export enum ProgType {
  EDUCATIONAL = 'Educational',
  VOCATIONAL = 'Vocational',
  MENTAL_HEALTH_BEHAVIORAL = 'Mental_Health_Behavioral',
  RELIGIOUS_FAITH_BASED = 'Religious_Faith-Based',
  RE_ENTRY = 'Re-Entry',
  THERAPEUTIC = 'Therapeutic',
  LIFE_SKILLS = 'Life_Skills',
}

// Credit Types (from backend/src/models/program.go)
export enum CreditType {
  COMPLETION = 'Completion',
  PARTICIPATION = 'Participation',
  EARNED_TIME = 'Earned-time',
  EDUCATION = 'Education',
}

// Program Class Status (from backend/src/models/program_classes.go)
export enum ClassStatus {
  SCHEDULED = 'Scheduled',
  ACTIVE = 'Active',
  CANCELLED = 'Cancelled',
  COMPLETED = 'Completed',
  PAUSED = 'Paused',
}

// Program Enrollment Status (from backend/src/models/program_classes.go)
export enum ProgramEnrollmentStatus {
  ENROLLED = 'Enrolled',
  ENROLLMENT_CANCELLED = 'EnrollmentCancelled',
  ENROLLMENT_COMPLETED = 'EnrollmentCompleted',
  ENROLLMENT_INCOMPLETE_WITHDRAWN = 'EnrollmentIncompleteWithdrawn',
  ENROLLMENT_INCOMPLETE_DROPPED = 'EnrollmentIncompleteDropped',
  ENROLLMENT_INCOMPLETE_FAILED_TO_COMPLETE = 'EnrollmentIncompleteFailedToComplete',
  ENROLLMENT_INCOMPLETE_TRANSFERED = 'EnrollmentIncompleteTransfered',
  ENROLLMENT_INCOMPLETE_SEGREGATED = 'EnrollmentIncompleteSegregated',
}

// Attendance Status (from backend/src/models/class_event.go)
export enum Attendance {
  PRESENT = 'present',
  ABSENT_EXCUSED = 'absent_excused',
  ABSENT_UNEXCUSED = 'absent_unexcused',
}

// Common interface for timestamps
export interface Timestamps {
  created_at: Date
  updated_at: Date
  deleted_at?: Date
}

// Common interface for user tracking
export interface UserTracking {
  create_user_id: number
  update_user_id: number
}

// Common interface for soft deletes
export interface SoftDelete {
  archived_at?: Date
}
