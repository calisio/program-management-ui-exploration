import React from 'react'

export const Residents = () => {
  return (
    <div className="bg-base-100 rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold text-base-content mb-4">Residents</h2>
      <p className="text-base-content/70">
        Manage resident information, enrollments, and track progress.
      </p>

      <div className="mt-6">
        <div className="overflow-x-auto">
          <table className="table table-zebra w-full">
            <thead>
              <tr>
                <th>Name</th>
                <th>Facility</th>
                <th>Status</th>
                <th>Enrollments</th>
                <th>At Risk</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>John Doe</td>
                <td>Facility A</td>
                <td><span className="badge badge-success">Active</span></td>
                <td>2</td>
                <td><span className="badge badge-ghost">No</span></td>
                <td>
                  <button className="btn btn-sm btn-ghost">View</button>
                  <button className="btn btn-sm btn-ghost">Edit</button>
                </td>
              </tr>
              <tr>
                <td>Jane Smith</td>
                <td>Facility A</td>
                <td><span className="badge badge-success">Active</span></td>
                <td>3</td>
                <td><span className="badge badge-warning">Yes</span></td>
                <td>
                  <button className="btn btn-sm btn-ghost">View</button>
                  <button className="btn btn-sm btn-ghost">Edit</button>
                </td>
              </tr>
              <tr>
                <td>Mike Johnson</td>
                <td>Facility B</td>
                <td><span className="badge badge-success">Active</span></td>
                <td>1</td>
                <td><span className="badge badge-ghost">No</span></td>
                <td>
                  <button className="btn btn-sm btn-ghost">View</button>
                  <button className="btn btn-sm btn-ghost">Edit</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}