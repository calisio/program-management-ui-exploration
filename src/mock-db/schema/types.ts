// User Roles
export enum UserRole {
  DEPARTMENT_ADMIN = 'department_admin',
  FACILITY_ADMIN = 'facility_admin'
}

// Program Types
export enum ProgramType {
  EDUCATIONAL = 'educational',
  VOCATIONAL = 'vocational',
  MENTAL_HEALTH_BEHAVIORAL = 'mental_health_behavioral',
  RELIGIOUS_FAITH_BASED = 'religious_faith_based',
  RE_ENTRY = 're_entry',
  THERAPEUTIC = 'therapeutic',
  LIFE_SKILLS = 'life_skills'
}

// Credit Types
export enum CreditType {
  COMPLETION = 'completion',
  PARTICIPATION = 'participation',
  EARNED_TIME = 'earned_time',
  EDUCATION = 'education'
}

// Class Status
export enum ClassStatus {
  SCHEDULED = 'scheduled',
  ACTIVE = 'active',
  CANCELLED = 'cancelled',
  COMPLETED = 'completed'
}

// Enrollment Status
export enum EnrollmentStatus {
  ENROLLED = 'enrolled',
  COMPLETED = 'completed',
  DROPPED = 'dropped',
  SUSPENDED = 'suspended',
  CANCELLED = 'cancelled'
}

// Attendance Status
export enum AttendanceStatus {
  PRESENT = 'present',
  ABSENT_EXCUSED = 'absent_excused',
  ABSENT_UNEXCUSED = 'absent_unexcused'
}

// Performance Levels for Facilities
export enum PerformanceLevel {
  HIGH = 'high',
  MEDIUM = 'medium',
  LOW = 'low'
}

// Class Recurrence Patterns
export enum RecurrencePattern {
  DAILY = 'daily',
  WEEKLY = 'weekly',
  BI_WEEKLY = 'bi_weekly',
  MONTHLY = 'monthly'
}