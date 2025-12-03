# Program Management Hub Roadmap

This roadmap outlines the development of the **Program Management Hub Frontend Prototype**, an interactive UI exploration that demonstrates reimagined workflows and user experience for UnlockEd's correctional education program management system. This frontend-only prototype focuses on stakeholder demonstration and user testing before committing to full implementation.

## Architecture Decision

**Shared pages with role-based conditional rendering** - All users access the same URLs but see different content based on their role (Department Admin vs Facility Admin). This enables consistent navigation while providing role-appropriate data presentations.

## Feature-Based Implementation Plan

Each feature provides **complete, demo-ready functionality** that can be demonstrated to stakeholders for feedback collection. Features are organized in dependency order for optimal development workflow.

### Feature 1: Foundation & Core Navigation
**Dependencies:** None
**Demo Capability:** Basic application navigation with role switching

1. [ ] **React Project Initialization** — Create React 18 + Vite + TypeScript project with Tailwind CSS + DaisyUI + Headless UI setup `[M]`
2. [ ] **Development Toolkit Setup** — Install Storybook for component showcase, Mock Service Worker (MSW) for realistic API simulation, React Router for navigation, testing infrastructure `[M]`
3. [ ] **Application Shell Development** — Create responsive layout with header, sidebar, and main content areas optimized for desktop administrative use `[M]`
4. [ ] **Role-Based Navigation System** — Implement navigation components with conditional rendering based on user role state `[M]`
5. [ ] **Role Switching Implementation** — Create simple role state management with Department Admin/Facility Admin switcher for demonstration purposes `[S]`
6. [ ] **Global State Management** — Set up React Context for user role and application-wide state management `[S]`
7. [ ] **Component Library Foundation** — Establish reusable component patterns and styling standards aligned with UnlockEd design system `[S]`

### Feature 2: Statewide Oversight Dashboard
**Dependencies:** Feature 1
**Demo Capability:** Complete statewide dashboard with facility heat map, at-risk resident display, and drill-down navigation

8. [ ] **Programs Route Implementation** — Create `/programs` route with role-based conditional rendering for Department Admin vs Facility Admin views `[M]`
9. [ ] **Facility Performance Heat Map** — Interactive 2x3 grid showing all facilities with color-coded performance metrics (green/yellow/red) based on program completion rates `[M]`
10. [ ] **At-Risk Residents Display** — Anonymous counts only with program breakdown (e.g., "12 total: 8 in GED, 4 in Anger Management") and cross-program analysis showing unique vs multi-program at-risk residents `[M]`
11. [ ] **Facilities Requiring Attention** — Clear list with transparent standards: completion rate below 60%, capacity utilization below 30%, at-risk residents exceeding 15% of enrollment `[M]`
12. [ ] **Two-Tab Data Structure** — Overview tab (real-time snapshot: 15 facilities, 127 programs, 2,341 residents) and Analytics tab (historical trends and performance metrics) `[M]`
13. [ ] **Facility Drill-Down Navigation** — Click any facility in heat map to view single-facility admin view (same page layout, filtered data) at `/programs/facility/[facility-id]` `[M]`
14. [ ] **Statewide Program Creation Button** — "Create Statewide Program" button in Department Admin view for multi-facility program creation `[M]`
15. [ ] **Statewide Program Totals** — High-level metrics showing total active programs statewide, type breakdown (7 program types), programs with at-risk residents, programs needing intervention `[S]`

### Feature 3: Program Creation & Management Suite
**Dependencies:** Feature 2 (needs facilities and programs to manage)
**Demo Capability:** Complete program CRUD wizard with multi-select program types and multi-facility assignment

16. [ ] **Facility Program CRUD Interface** — Create, read, update, delete operations for programs within a single facility with proper validation `[M]`
17. [ ] **Program Creation Wizard - Basic Information** — Program name, description, funding_type with multi-select program type interface (Educational, Vocational, Mental_Health_Behavioral, Religious_Faith-Based, Re-Entry, Therapeutic, Life_Skills) `[M]`
18. [ ] **Program Creation Wizard - Multi-Facility Assignment** — Department Admin: Multi-facility selection with real-time capacity data; Facility Admin: Single facility (pre-selected) `[M]`
19. [ ] **Program Creation Wizard - Configuration** — Duration, schedule requirements, capacity limits, instructor requirements, prerequisites, and enrollment criteria `[M]`
20. [ ] **Program Creation Wizard - Review & Create** — Summary of all facility assignments and selected program types, creates program record + facilities_programs relationships + program_types relationships `[M]`
21. [ ] **Instructor Assignment System** — Visual instructor workload distribution and program assignment interface with facility-specific program owner assignment `[M]`
22. [ ] **Capacity Management Dashboard** — Real-time enrollment tracking, waitlist management, and capacity utilization optimization across facility assignments `[M]`
23. [ ] **Detailed Program Drill-Down** — Individual program views with facility assignments, instructor assignments, enrollment numbers, class schedules, and performance metrics `[S]`

### Feature 4: Class Operations & Scheduling
**Dependencies:** Feature 3 (needs programs to create classes)
**Demo Capability:** Interactive calendar scheduling with conflict detection and enrollment management

24. [ ] **Interactive Calendar Scheduling** — Calendar-based class scheduling with drag-and-drop functionality and recurring class setup `[M]`
25. [ ] **Scheduling Conflict Detection** — Automatic detection of room conflicts, instructor double-booking, and capacity issues with visual alerts `[M]`
26. [ ] **Enrollment Status Management** — Dynamic enrollment rules based on class status (Scheduled: Enrolled/Cancelled only; Active: All status options) `[M]`
27. [ ] **Class Detail Views** — Comprehensive class information including schedule, roster, attendance tracking foundation, and instructor assignments `[S]`

### Feature 5: Attendance & Student Support System
**Dependencies:** Feature 4 (needs classes to track attendance)
**Demo Capability:** Digital attendance system with automated at-risk flagging and intervention workflows

28. [ ] **Digital Attendance Interface** — Intuitive attendance capture system with bulk check-in, excused/unexcused absence marking, and real-time updates `[M]`
29. [ ] **Automated At-Risk Flagging** — System identifies residents with 3+ unexcused absences with program-level analysis for systemic vs individual issue identification `[M]`
30. [ ] **Engagement Metrics Visualization** — Charts and dashboards showing attendance patterns, participation trends, and engagement levels across programs and facilities `[M]`
31. [ ] **Support-Focused Intervention Workflows** — Resident-centered intervention tracking with support planning and progress monitoring `[S]`

### Feature 6: Multi-Role Interface Expansion
**Dependencies:** Feature 5 (needs complete workflows to expand)
**Demo Capability:** Complete user experience across all roles with specialized interfaces

32. [ ] **Department Admin Advanced Tools** — Statewide analytics dashboard, resource allocation tools, multi-facility performance comparison, and intervention oversight `[M]`
33. [ ] **Facility Admin Operations** — Staff management interface, facility performance optimization tools, local resource planning, and program effectiveness tracking `[M]`
34. [ ] **Teacher Interface** — Class management tools, student progress tracking `[S]`
35. [ ] **Resident Clerk Limited Access** — Privacy-controlled data entry interfaces with strict access limitations and audit logging `[S]`

### Feature 7: Analytics & Reporting Suite
**Dependencies:** Feature 6 (needs data from all workflows)
**Demo Capability:** Interactive performance dashboards with automated compliance reporting

36. [ ] **Interactive Performance Dashboards** — Advanced analytics with trend analysis, facility benchmarking `[M]`
37. [ ] **Automated Compliance Reporting** — One-click report generation for regulatory compliance, program outcomes, and performance metrics `[M]`

## Interactive Testing Strategy

After each milestone completion:
1. **Stakeholder Demonstration** — Live walkthrough showing implemented features with role switching
2. **Free-Form Exploration** — Allow stakeholders to interact naturally with the interface and provide feedback
3. **Feedback Collection** — Structured observation and iteration planning before next milestone
4. **Progress Validation** — Ensure all features work correctly and meet stakeholder expectations

## Technical Approach

- **Progressive Development**: Each milestone builds upon previous work without breaking existing functionality
- **Mock Data Strategy**: Realistic data mimicking existing UnlockEd database structure for authentic demonstrations
- **Component Reusability**: Build reusable components alongside features for consistency and efficiency
- **Performance Focus**: Optimize for fast loading and responsive interaction suitable for busy administrators

## Success Criteria

### Technical Success
- All milestones deliver immediately testable functionality
- Role switching works seamlessly across all features
- Application loads within 3 seconds, interactions within 500ms
- Maintains code quality standards and TypeScript best practices

### User Experience Success
- Critical tasks completable within 30 seconds for time-pressed administrators
- Intuitive navigation requiring minimal explanation
- Professional appearance suitable for corrections administration
- Resident-centered design evident throughout all interfaces

> Notes
> - **Frontend-Only Focus**: All milestones use mock data, no backend implementation required
> - **Interactive Testing**: Each milestone provides stakeholder-ready functionality for demonstration and feedback
> - **Role-Based Rendering**: Shared pages with conditional content based on user role state
> - **Privacy First**: At-risk resident displays use anonymous counts only, no individual identifiers
> - **Resident Upliftment**: All features prioritize supporting resident rehabilitation and educational success