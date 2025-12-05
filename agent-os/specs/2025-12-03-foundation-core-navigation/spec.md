# Specification: Foundation & Core Navigation

## Goal
Establish the core application infrastructure, navigation system, and role-switching capabilities that provide the foundation for all subsequent Program Management Hub features, enabling rapid prototyping with mock data while aligning with UnlockEd's existing technology stack.

## User Stories
- As a Department Admin, I want to switch between different role views so that I can understand how different users experience the system
- As a Facility Admin, I want to navigate consistently across different sections so that I can efficiently manage my facility operations
- As a developer, I want a robust foundation with mock data so that I can build features rapidly without backend dependencies

## Specific Requirements

**Project Setup & Development Environment**
- Initialize React 18 + Vite + TypeScript project with strict type checking enabled
- Configure Tailwind CSS with DaisyUI components and custom color palette integration
- Set up Mock Service Worker (MSW) for API simulation with realistic response delays
- Configure React Router with essential routes only (dashboard, programs, classes, residents, settings)
- Establish ESLint + Prettier configuration following UnlockEd coding standards
- Set up development scripts for local deployment without Storybook dependency

**Application Shell Architecture**
- Fixed 200px sidebar navigation component with consistent spacing and typography
- Responsive header with role indicator and settings menu (1024px minimum viewport)
- Main content area with proper padding and content container structure
- Footer component with application version and basic navigation
- Error boundary implementation for graceful error handling
- Loading state components for async operations

**Role-Based Navigation System**
- React Context for role state management (Department Admin, Facility Admin only)
- Conditional rendering framework based on current user role
- Role switching mechanism hidden in settings menu (not persistent visible UI)
- Navigation items that adapt based on role permissions
- Route protection with role-based access control
- Consistent URL structure across roles with different content rendering
- Replicates current product environment with exactly two user roles

**Mock Database Architecture**
- **Centralized mock database system** in `/src/mock-db/` folder for global accessibility
- **Table-like file organization**: `facilities.json`, `programs.json`, `residents.json`, `enrollments.json`, `classes.json`, `attendance.json`
- **Service layer**: MockDatabase service with entity-specific services for easy component access
- **TypeScript interfaces** for all data entities matching UnlockEd database schema
- **Small but comprehensive dataset**: 3 facilities, 10-15 programs, 30 residents with fully interactive relationships

**Interactive Data Relationships**
- **Facilities ↔ Programs** (Many-to-Many via facilities_programs junction table)
- **Programs ↔ Program Types** (Many-to-Many: Educational, Vocational, Mental_Health_Behavioral, Religious_Faith-Based, Re-Entry, Therapeutic, Life_Skills)
- **Programs ↔ Credit Types** (Many-to-Many: Completion, Participation, Earned-time, Education)
- **Programs → Classes** (One-to-Many relationship)
- **Classes → Class Events** (One-to-Many with recurrence patterns)
- **Classes ↔ Residents** (Many-to-Many via enrollments)
- **Class Events ↔ Residents** (Many-to-Many via attendance)

**Business Logic Constraints**
- **Enrollment Rules**: Class status determines available enrollment statuses (Scheduled: Enrolled/Cancelled only; Active: All statuses)
- **Capacity Limits**: Programs/classes enforce maximum enrollment restrictions
- **Attendance Tracking**: Only recorded for active classes with existing enrollments
- **At-Risk Calculation**: Residents flagged after 3+ unexcused absences following initial attendance

**Data Consistency Validation**
- **Resident Count Verification**: Total residents across all facilities = 30
- **Program Enrollment Validation**: Sum of enrollments per program ≤ program capacity
- **Class Attendance Integrity**: Attendance records must reference existing enrollments
- **Facility Program Alignment**: Programs offered at facilities must match junction table records

**Component Library Foundation**
- Reusable UI components following single responsibility principle
- Headless UI integration for accessibility compliance
- DaisyUI component customization with brand colors
- Consistent prop interfaces with TypeScript definitions
- Component composition patterns for complex UI structures
- Minimal custom CSS leveraging Tailwind utilities

**State Management & Data Flow**
- React Context for global application state (user role, settings)
- SWR for data fetching and caching with MSW integration
- Local component state for UI interactions
- Optimistic updates for better user experience
- Error handling and retry logic for failed requests
- Loading and error state management across all components

**Development & Build Configuration**
- Vite build configuration optimized for production deployment
- Environment variable configuration for different deployment targets
- Static export capability for offline demonstrations
- Performance optimization with code splitting and lazy loading
- Asset optimization and purging of unused Tailwind styles
- TypeScript strict mode with comprehensive type checking

## Visual Design

**`planning/visuals/color-palette.png`**
- Primary brand colors for headers, sidebars, and action buttons
- Secondary colors for highlights, warnings, and status indicators
- Dark mode equivalents for all color tokens
- Text color hierarchy with proper contrast ratios
- Border and background color system for consistent UI elements
- Interactive state colors (hover, active, disabled) for all components
- Status color palette (success, warning, error, info) for data visualization

## Existing Code to Leverage

**UnlockEd Technology Stack Alignment**
- React 18, TypeScript, Vite, TailwindCSS already in existing stack - zero migration needed
- DaisyUI, React Router, SWR, React Hook Form, Heroicons already implemented
- Component patterns and naming conventions from existing codebase
- CSS methodology and design system tokens from current standards
- Development workflow and build configuration patterns

**Mock Service Worker Patterns**
- MSW setup for API mocking during frontend development
- Request/response handler organization and data structure patterns
- Error simulation and loading state management approaches
- API endpoint design consistent with existing Go backend structure

**React Context State Management**
- Provider pattern implementation for global state
- Role-based conditional rendering logic patterns
- Component composition and state lifting strategies
- TypeScript interface design for type-safe state management

## Out of Scope
- Mobile and tablet responsive design (desktop-only, 1024px minimum)
- Real API integration (MSW mock data only)
- User authentication and login/logout functionality
- Persistent user sessions and data storage
- Advanced data visualization and charting components
- File upload and document management features
- Email notifications and communication tools
- Advanced reporting and analytics dashboards
- Multi-language support and internationalization
- Accessibility compliance beyond basic ARIA attributes