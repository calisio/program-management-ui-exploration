import React from 'react'

export const Classes = () => {
  return (
    <div className="bg-base-100 rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold text-base-content mb-4">Classes</h2>
      <p className="text-base-content/70">
        View class schedules, manage enrollments, and track attendance.
      </p>

      <div className="mt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="card bg-base-100 shadow-lg border border-base-300">
            <div className="card-body">
              <h3 className="card-title">Literacy Basics</h3>
              <p className="text-sm text-base-content/70">Instructor: Teacher A</p>
              <p className="text-sm text-base-content/70">Mon-Wed-Fri 09:00-10:00</p>
              <p className="text-sm text-base-content/70">Room: Classroom 1</p>
              <div className="card-actions justify-end">
                <span className="badge badge-success">Active</span>
                <button className="btn btn-sm btn-primary">View Details</button>
              </div>
            </div>
          </div>

          <div className="card bg-base-100 shadow-lg border border-base-300">
            <div className="card-body">
              <h3 className="card-title">Math Fundamentals</h3>
              <p className="text-sm text-base-content/70">Instructor: Teacher B</p>
              <p className="text-sm text-base-content/70">Tue-Thu 14:00-15:00</p>
              <p className="text-sm text-base-content/70">Room: Classroom 2</p>
              <div className="card-actions justify-end">
                <span className="badge badge-success">Active</span>
                <button className="btn btn-sm btn-primary">View Details</button>
              </div>
            </div>
          </div>

          <div className="card bg-base-100 shadow-lg border border-base-300">
            <div className="card-body">
              <h3 className="card-title">Carpentry Workshop</h3>
              <p className="text-sm text-base-content/70">Instructor: Instructor C</p>
              <p className="text-sm text-base-content/70">Mon-Wed-Fri 10:00-12:00</p>
              <p className="text-sm text-base-content/70">Room: Workshop 1</p>
              <div className="card-actions justify-end">
                <span className="badge badge-success">Active</span>
                <button className="btn btn-sm btn-primary">View Details</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}