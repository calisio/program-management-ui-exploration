import React from 'react'

export const Settings = () => {
  return (
    <div className="bg-base-100 rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold text-base-content mb-4">Settings</h2>
      <p className="text-base-content/70">
        Configure application settings and manage user preferences.
      </p>

      <div className="mt-6 space-y-6">
        <div className="card bg-base-100 shadow-lg border border-base-300">
          <div className="card-body">
            <h3 className="card-title">Application Settings</h3>
            <div className="form-control">
              <label className="label cursor-pointer">
                <span className="label-text">Enable notifications</span>
                <input type="checkbox" className="checkbox toggle toggle-primary" defaultChecked />
              </label>
            </div>
            <div className="form-control">
              <label className="label cursor-pointer">
                <span className="label-text">Dark mode</span>
                <input type="checkbox" className="checkbox toggle toggle-primary" />
              </label>
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Refresh interval</span>
              </label>
              <select className="select select-bordered">
                <option>30 seconds</option>
                <option>1 minute</option>
                <option>5 minutes</option>
                <option>Never</option>
              </select>
            </div>
          </div>
        </div>

        <div className="card bg-base-100 shadow-lg border border-base-300">
          <div className="card-body">
            <h3 className="card-title">Role Simulation (Development Only)</h3>
            <p className="text-sm text-base-content/70 mb-4">
              Switch between different user roles to test role-based features.
            </p>
            <div className="card-actions">
              <button className="btn btn-primary">Department Admin</button>
              <button className="btn btn-secondary">Facility Admin</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}