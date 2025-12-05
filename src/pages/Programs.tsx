import React from 'react'

export const Programs = () => {
  return (
    <div className="bg-base-100 rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold text-base-content mb-4">Programs</h2>
      <p className="text-base-content/70">
        Manage and view all educational, vocational, and therapeutic programs.
      </p>

      <div className="mt-6">
        <div className="overflow-x-auto">
          <table className="table table-zebra w-full">
            <thead>
              <tr>
                <th>Program Name</th>
                <th>Type</th>
                <th>Facility</th>
                <th>Capacity</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Basic Education</td>
                <td>Educational</td>
                <td>Facility A</td>
                <td>30/30</td>
                <td><span className="badge badge-success">Active</span></td>
                <td>
                  <button className="btn btn-sm btn-ghost">View</button>
                  <button className="btn btn-sm btn-ghost">Edit</button>
                </td>
              </tr>
              <tr>
                <td>Vocational Training</td>
                <td>Vocational</td>
                <td>Facility A</td>
                <td>18/20</td>
                <td><span className="badge badge-success">Active</span></td>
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