import React from 'react'
import './FilterBar.css'

export const FilterBar = ({ filters, onFilterChange }) => {
  return (
    <div className="filter-bar">
      <div className="filter-group">
        <label>Status</label>
        <select
          value={filters.status || ''}
          onChange={(e) => onFilterChange('status', e.target.value)}
          className="filter-select"
        >
          <option value="">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="paid">Paid</option>
          <option value="overdue">Overdue</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Search</label>
        <input
          type="text"
          placeholder="Search by ID or client..."
          value={filters.search || ''}
          onChange={(e) => onFilterChange('search', e.target.value)}
          className="filter-input"
        />
      </div>

      <div className="filter-group">
        <label>Sort By</label>
        <select
          value={filters.sortBy || 'date'}
          onChange={(e) => onFilterChange('sortBy', e.target.value)}
          className="filter-select"
        >
          <option value="date">Date</option>
          <option value="amount">Amount</option>
          <option value="client">Client</option>
        </select>
      </div>
    </div>
  )
}
