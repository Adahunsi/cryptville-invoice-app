import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useInvoices } from '../hooks/useInvoices'
import { InvoiceList } from '../components/InvoiceList/InvoiceList'
import { FilterBar } from '../components/FilterBar/FilterBar'
import { Button } from '../components/ui/Button'
import { EmptyState } from '../components/EmptyState/EmptyState'
import './InvoiceListPage.css'

export const InvoiceListPage = () => {
  const navigate = useNavigate()
  const { invoices, fetchInvoices, removeInvoice } = useInvoices()
  const [filters, setFilters] = useState({})

  useEffect(() => {
    fetchInvoices()
  }, [fetchInvoices])

  const handleFilterChange = (filterName, value) => {
    setFilters((prev) => ({
      ...prev,
      [filterName]: value,
    }))
  }

  const filteredInvoices = invoices.filter((invoice) => {
    if (filters.status && invoice.status !== filters.status) return false
    if (filters.search) {
      const search = filters.search.toLowerCase()
      return (
        invoice.id.toLowerCase().includes(search) ||
        invoice.clientName.toLowerCase().includes(search)
      )
    }
    return true
  })

  const sortedInvoices = [...filteredInvoices].sort((a, b) => {
    if (filters.sortBy === 'amount') {
      return b.total - a.total
    }
    if (filters.sortBy === 'client') {
      return a.clientName.localeCompare(b.clientName)
    }
    return new Date(b.date) - new Date(a.date)
  })

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this invoice?')) {
      await removeInvoice(id)
    }
  }

  return (
    <div className="invoice-list-page">
      <div className="page-header">
        <h1>Invoices</h1>
        <Button
          variant="primary"
          onClick={() => navigate('/invoice/new')}
        >
          Create Invoice
        </Button>
      </div>

      <FilterBar filters={filters} onFilterChange={handleFilterChange} />

      {sortedInvoices.length === 0 ? (
        <EmptyState
          title={invoices.length === 0 ? 'No Invoices Yet' : 'No Results'}
          description={
            invoices.length === 0
              ? 'Create your first invoice to get started'
              : 'Try adjusting your filters'
          }
          action={
            invoices.length === 0 ? (
              <Button
                variant="primary"
                onClick={() => navigate('/invoice/new')}
              >
                Create Invoice
              </Button>
            ) : null
          }
        />
      ) : (
        <InvoiceList
          invoices={sortedInvoices}
          onDelete={handleDelete}
        />
      )}
    </div>
  )
}
