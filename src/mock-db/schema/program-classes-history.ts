export interface ProgramClassesHistory {
  id: number
  parent_ref_id: number // References modified record ID
  table_name: string
  before_update: any // JSON data
  after_update: any // JSON data
  created_at: Date
}

export interface ProgramClassesHistorySummary {
  id: number
  parent_ref_id: number
  table_name: string
  change_type: 'create' | 'update' | 'delete'
  changed_at: Date
  changed_fields: string[]
}

export interface ProgramClassesHistoryWithDetails extends ProgramClassesHistory {
  change_summary: {
    operation: string
    field_count: number
    significant_changes: string[]
  }
}
