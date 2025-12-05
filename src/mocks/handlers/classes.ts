import { http, HttpResponse } from 'msw'

// Mock classes data (temporary - will be replaced by mock database)
const mockClasses = [
  {
    id: 1,
    name: 'Literacy Basics',
    program_id: 1,
    instructor: 'Teacher A',
    schedule: 'Mon-Wed-Fri 09:00-10:00',
    room: 'Classroom 1',
    capacity: 20,
    current_enrollment: 18,
    status: 'active',
  },
  {
    id: 2,
    name: 'Math Fundamentals',
    program_id: 1,
    instructor: 'Teacher B',
    schedule: 'Tue-Thu 14:00-15:00',
    room: 'Classroom 2',
    capacity: 15,
    current_enrollment: 12,
    status: 'active',
  },
  {
    id: 3,
    name: 'Carpentry Workshop',
    program_id: 2,
    instructor: 'Instructor C',
    schedule: 'Mon-Wed-Fri 10:00-12:00',
    room: 'Workshop 1',
    capacity: 10,
    current_enrollment: 8,
    status: 'active',
  },
]

// Simulate realistic network delays (200-500ms)
const getRandomDelay = () => Math.floor(Math.random() * 300) + 200

// Class API handlers
export const classesHandlers = [
  // Get all classes
  http.get('/api/classes', async ({ request }) => {
    await new Promise(resolve => setTimeout(resolve, getRandomDelay()))

    const url = new URL(request.url)
    const programId = url.searchParams.get('program_id')
    const status = url.searchParams.get('status')
    let filteredClasses = mockClasses

    if (programId) {
      filteredClasses = filteredClasses.filter(c => c.program_id === Number(programId))
    }

    if (status) {
      filteredClasses = filteredClasses.filter(c => c.status === status)
    }

    return HttpResponse.json({
      data: filteredClasses,
      total: filteredClasses.length,
      page: 1,
      pageSize: 50,
    }, { status: 200 })
  }),

  // Get specific class
  http.get('/api/classes/:id', async ({ params }) => {
    await new Promise(resolve => setTimeout(resolve, getRandomDelay()))

    const { id } = params
    const classItem = mockClasses.find(c => c.id === Number(id))

    if (!classItem) {
      return HttpResponse.json(
        { error: 'Class not found', message: `No class exists with ID: ${id}` },
        { status: 404 }
      )
    }

    return HttpResponse.json({ data: classItem }, { status: 200 })
  }),

  // Create class
  http.post('/api/classes', async ({ request }) => {
    await new Promise(resolve => setTimeout(resolve, getRandomDelay()))

    try {
      const body = await request.json() as any

      // Basic validation
      if (!body.name || !body.program_id || !body.instructor) {
        return HttpResponse.json(
          {
            error: 'Validation failed',
            message: 'Name, program_id, and instructor are required',
            details: {
              name: !body.name ? 'Name is required' : null,
              program_id: !body.program_id ? 'Program ID is required' : null,
              instructor: !body.instructor ? 'Instructor is required' : null,
            }
          },
          { status: 400 }
        )
      }

      const newClass = {
        id: mockClasses.length + 1,
        ...body,
        status: 'active',
        current_enrollment: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }

      return HttpResponse.json({
        message: 'Class created successfully',
        data: newClass
      }, { status: 201 })
    } catch (error) {
      return HttpResponse.json(
        { error: 'Invalid JSON', message: 'Request body must be valid JSON' },
        { status: 400 }
      )
    }
  }),

  // Update class
  http.put('/api/classes/:id', async ({ params, request }) => {
    await new Promise(resolve => setTimeout(resolve, getRandomDelay()))

    const { id } = params
    const classItem = mockClasses.find(c => c.id === Number(id))

    if (!classItem) {
      return HttpResponse.json(
        { error: 'Class not found', message: `No class exists with ID: ${id}` },
        { status: 404 }
      )
    }

    try {
      const body = await request.json() as any
      const updatedClass = {
        ...classItem,
        ...body,
        id: Number(id),
        updated_at: new Date().toISOString(),
      }

      return HttpResponse.json({
        message: 'Class updated successfully',
        data: updatedClass
      }, { status: 200 })
    } catch (error) {
      return HttpResponse.json(
        { error: 'Invalid JSON', message: 'Request body must be valid JSON' },
        { status: 400 }
      )
    }
  }),

  // Delete class
  http.delete('/api/classes/:id', async ({ params }) => {
    await new Promise(resolve => setTimeout(resolve, getRandomDelay()))

    const { id } = params
    const classItem = mockClasses.find(c => c.id === Number(id))

    if (!classItem) {
      return HttpResponse.json(
        { error: 'Class not found', message: `No class exists with ID: ${id}` },
        { status: 404 }
      )
    }

    // Simulate checking if class has active enrollments
    if (classItem.current_enrollment > 0) {
      return HttpResponse.json(
        {
          error: 'Cannot delete class',
          message: 'Class has active enrollments. Please transfer residents before deletion.',
          current_enrollment: classItem.current_enrollment
        },
        { status: 409 }
      )
    }

    return HttpResponse.json({
      message: 'Class deleted successfully',
      data: { id: Number(id), deleted: true }
    }, { status: 200 })
  }),

  // Get class schedule
  http.get('/api/classes/schedule', async () => {
    await new Promise(resolve => setTimeout(resolve, getRandomDelay()))

    const schedule = mockClasses.map(cls => ({
      id: cls.id,
      name: cls.name,
      schedule: cls.schedule,
      room: cls.room,
      instructor: cls.instructor,
      status: cls.status,
    }))

    return HttpResponse.json({
      data: schedule,
      total: schedule.length,
    }, { status: 200 })
  }),
]