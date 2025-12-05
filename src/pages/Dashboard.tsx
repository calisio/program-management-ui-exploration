import React from 'react'

export const Dashboard = () => {
  return (
    <div className="space-y-6">
      <div className="bg-base-100 rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold text-base-content mb-4">Dashboard</h2>
        <p className="text-base-content/70">
          Welcome to the Program Management Hub. This is the main dashboard view.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-base-100 rounded-lg shadow p-6">
          <div className="stat">
            <div className="stat-title">Total Residents</div>
            <div className="stat-value text-primary">30</div>
            <div className="stat-desc">Across all facilities</div>
          </div>
        </div>

        <div className="bg-base-100 rounded-lg shadow p-6">
          <div className="stat">
            <div className="stat-title">Active Programs</div>
            <div className="stat-value text-secondary">12</div>
            <div className="stat-desc">3 facilities</div>
          </div>
        </div>

        <div className="bg-base-100 rounded-lg shadow p-6">
          <div className="stat">
            <div className="stat-title">Total Classes</div>
            <div className="stat-value text-accent">45</div>
            <div className="stat-desc">Running this week</div>
          </div>
        </div>

        <div className="bg-base-100 rounded-lg shadow p-6">
          <div className="stat">
            <div className="stat-title">At Risk</div>
            <div className="stat-value text-warning">3</div>
            <div className="stat-desc">Need attention</div>
          </div>
        </div>
      </div>
    </div>
  )
}