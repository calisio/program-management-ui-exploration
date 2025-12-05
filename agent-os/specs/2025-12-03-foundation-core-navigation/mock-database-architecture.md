# Mock Database Architecture Specification

## Overview
Comprehensive mock database system that simulates real database relationships and business logic for the Program Management Hub prototype. This architecture enables fully interactive demonstrations without backend dependencies while maintaining data consistency and integrity.

## File Structure

```
src/mock-db/
├── schema/
│   ├── index.ts                    # Export all interfaces
│   ├── facility.ts                 # Facility entity interfaces
│   ├── program.ts                  # Program entity interfaces
│   ├── resident.ts                 # Resident entity interfaces
│   ├── class.ts                    # Class entity interfaces
│   ├── enrollment.ts               # Enrollment entity interfaces
│   ├── attendance.ts               # Attendance entity interfaces
│   └── types.ts                    # Enum definitions (ProgramType, CreditType, etc.)
├── data/
│   ├── facilities.json             # 3 facilities with different performance levels
│   ├── programs.json               # 10-15 programs with overlapping/facility-specific
│   ├── residents.json              # 30 residents with enrollment/attendance data
│   ├── enrollments.json            # Program enrollment relationships
│   ├── classes.json                # Class instances with schedules/instructors
│   ├── attendance.json             # Attendance records for classes
│   ├── programTypes.json           # Program type definitions (7 types)
│   ├── creditTypes.json            # Credit type definitions (4 types)
│   └── facilitiesPrograms.json     # Junction table for facility-program relationships
├── services/
│   ├── MockDatabase.ts             # Main database service and data loader
│   ├── facilitiesService.ts        # Facility-specific queries and operations
│   ├── programsService.ts          # Program-specific queries and operations
│   ├── residentsService.ts         # Resident-specific queries and operations
│   ├── classesService.ts           # Class-specific queries and operations
│   └── enrollmentService.ts        # Enrollment-specific queries and operations
├── generators/
│   ├── generateMockData.ts         # Data generation logic with relationships
│   ├── validateRelationships.ts    # Data consistency validation
│   └── seedDatabase.ts             # Database initialization script
└── utils/
    ├── relationshipValidation.ts    # Relationship integrity checks
    └── dataGenerators.ts           # Realistic data generation utilities
```

## Entity Relationships

### Core Entity Hierarchy

```
Facilities (3)
├── Programs (10-15 total, via facilities_programs)
│   ├── Classes (3-5 per program)
│   │   └── Events (recurring schedules)
│   │       └── Attendance Records
│   └── Enrollments (residents → programs)
└── Residents (30 total)
    ├── Enrollments (resident → program → class)
    └── Attendance Records (resident → class event)
```

### Detailed Relationship Mapping

#### 1. Facilities ↔ Programs (Many-to-Many)
- **Junction Table**: `facilitiesPrograms.json`
- **Fields**: `facility_id`, `program_id`, `program_owner`, `created_at`, `updated_at`
- **Rules**: A program can be offered at multiple facilities, a facility can have multiple programs

#### 2. Programs ↔ Program Types (Many-to-Many)
- **Junction Table**: `programTypes.json`
- **Program Types Available**:
  - `Educational` - Academic and educational programs
  - `Vocational` - Job training and skill development programs
  - `Mental_Health_Behavioral` - Mental health and behavioral programs
  - `Religious_Faith-Based` - Religious and faith-based programs
  - `Re-Entry` - Re-entry and post-release preparation programs
  - `Therapeutic` - Therapeutic and counseling programs
  - `Life_Skills` - Life skills and personal development programs
- **Rules**: A program can have multiple types, enabling flexible classification

#### 3. Programs ↔ Credit Types (Many-to-Many)
- **Junction Table**: `creditTypes.json`
- **Credit Types Available**:
  - `Completion` - Program completion credit
  - `Participation` - Participation-based credit
  - `Earned-time` - Sentence reduction credit
  - `Education` - Educational achievement credit
- **Rules**: Programs can offer multiple types of credit

#### 4. Programs → Classes (One-to-Many)
- **Relationship**: One program can have multiple class sections
- **Class Fields**: `program_id`, `facility_id`, `capacity`, `instructor_name`, `status`, `start_dt`, `end_dt`, `credit_hours`
- **Class Status**: `Scheduled`, `Active`, `Cancelled`, `Completed`, `Paused`

#### 5. Classes ↔ Residents (Many-to-Many via Enrollments)
- **Junction Table**: `enrollments.json`
- **Enrollment Statuses**:
  - Based on class `Scheduled` status: `Enrolled`, `EnrollmentCancelled`
  - Based on class `Active` status: `Enrolled`, `EnrollmentCancelled`, `EnrollmentCompleted`, `EnrollmentIncompleteWithdrawn`, `EnrollmentIncompleteDropped`, `EnrollmentIncompleteFailedToComplete`, `EnrollmentIncompleteTransfered`, `EnrollmentIncompleteSegregated`

#### 6. Classes → Class Events (One-to-Many)
- **Relationship**: Recurring class schedule instances
- **Event Fields**: `class_id`, `duration`, `recurrence_rule`, `room`, `event_override_data`

#### 7. Class Events ↔ Residents (Many-to-Many via Attendance)
- **Junction Table**: `attendance.json`
- **Attendance Status**: `Present`, `Absent_Excused`, `Absent_Unexcused`
- **Business Logic**: At-risk residents flagged after 3+ `Absent_Unexcused` following initial `Present` attendance

## Business Logic Implementation

### Enrollment Status Rules
```typescript
const getAvailableEnrollmentStatuses = (classStatus: ClassStatus): EnrollmentStatus[] => {
  switch (classStatus) {
    case 'Scheduled':
      return ['Enrolled', 'EnrollmentCancelled'];
    case 'Active':
      return [
        'Enrolled', 'EnrollmentCancelled', 'EnrollmentCompleted',
        'EnrollmentIncompleteWithdrawn', 'EnrollmentIncompleteDropped',
        'EnrollmentIncompleteFailedToComplete', 'EnrollmentIncompleteTransfered',
        'EnrollmentIncompleteSegregated'
      ];
    default:
      return [];
  }
};
```

### At-Risk Detection Algorithm
```typescript
const identifyAtRiskResidents = (residentId: string, attendanceRecords: AttendanceRecord[]): boolean => {
  const attendance = attendanceRecords.filter(record => record.resident_id === residentId);
  const initialAttendance = attendance.find(record => record.attendance_status === 'Present');

  if (!initialAttendance) return false;

  const subsequentAbsences = attendance
    .filter(record => record.date > initialAttendance.date)
    .filter(record => record.attendance_status === 'Absent_Unexcused');

  return subsequentAbsences.length >= 3;
};
```

### Capacity Validation
```typescript
const validateEnrollmentCapacity = (programId: string, currentEnrollments: Enrollment[]): boolean => {
  const program = programs.find(p => p.id === programId);
  const enrollmentCount = currentEnrollments.filter(e => e.program_id === programId).length;
  return enrollmentCount < program.capacity;
};
```

## Data Consistency Validation Rules

### 1. Global Constraints
- **Total Residents**: Exactly 30 across all facilities
- **Facility Count**: Exactly 3 facilities (high/medium/low performing)
- **Program Count**: 10-15 programs total (mix of overlapping and facility-specific)

### 2. Relationship Integrity
- **All enrollments** must reference existing `resident_id`, `program_id`, and `class_id`
- **All attendance records** must reference existing `event_id` and `resident_id`
- **All class events** must reference existing `class_id`
- **All classes** must reference existing `program_id` and `facility_id`

### 3. Business Rule Compliance
- **Class capacity**: No enrollments exceed class capacity
- **Attendance logic**: Attendance only for active classes with existing enrollments
- **At-risk calculation**: Accurate flagging based on attendance patterns
- **Status consistency**: Enrollment status matches class status rules

## Service Layer Implementation

### Main Database Service
```typescript
class MockDatabase {
  private facilities: Facility[];
  private programs: Program[];
  private residents: Resident[];
  private enrollments: Enrollment[];
  private classes: Class[];
  private attendance: AttendanceRecord[];

  constructor() {
    this.loadData();
    this.validateRelationships();
  }

  // CRUD operations with business logic validation
  // Relationship querying methods
  // Data consistency checking
}
```

### Entity-Specific Services
```typescript
// Example: ProgramsService
class ProgramsService {
  constructor(private db: MockDatabase) {}

  getProgramsByFacility(facilityId: string): Program[]
  getProgramsByType(programType: ProgramType): Program[]
  validateCapacity(programId: string): boolean
  getEnrollmentStats(programId: string): EnrollmentStats
}
```

## Integration with Components

### React Hooks for Data Access
```typescript
// Custom hooks for easy component integration
export const useFacilities = () => {
  return useQuery(['facilities'], () => mockDatabase.getFacilities());
};

export const usePrograms = (facilityId?: string) => {
  return useQuery(['programs', facilityId], () =>
    facilityId ? mockDatabase.getProgramsByFacility(facilityId) : mockDatabase.getAllPrograms()
  );
};
```

### MSW Integration
```typescript
// Mock API endpoints that use the database service
rest.get('/api/facilities', (req, res, ctx) => {
  return res(ctx.json(mockDatabase.getFacilities()));
});

rest.post('/api/programs', (req, res, ctx) => {
  const programData = req.json();
  const validation = mockDatabase.validateNewProgram(programData);

  if (!validation.isValid) {
    return res(ctx.status(400), ctx.json({ error: validation.error }));
  }

  const newProgram = mockDatabase.createProgram(programData);
  return res(ctx.status(201), ctx.json(newProgram));
});
```

This mock database architecture provides a robust foundation for realistic prototyping while maintaining the flexibility to easily transition to a real backend database in production.