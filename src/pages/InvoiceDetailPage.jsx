import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useInvoices } from '../hooks/useInvoices'
import { InvoiceDetail } from '../components/InvoiceDetail/InvoiceDetail'
import { InvoiceForm } from '../components/InvoiceForm/InvoiceForm'
import { Button } from '../components/ui/Button'
import './InvoiceDetailPage.css'

export const InvoiceDetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { currentInvoice, fetchInvoiceById, saveOrUpdateInvoice, removeInvoice } = useInvoices()
  const [isEditing, setIsEditing] = useState(id === 'new')

  useEffect(() => {
    if (id !== 'new') {
      fetchInvoiceById(id)
    }
  }, [id, fetchInvoiceById])

  const handleSave = async (invoice) => {
    await saveOrUpdateInvoice(invoice)
    setIsEditing(false)
    if (id === 'new') {
      navigate(`/invoice/${invoice.id}`)
    }
  }

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this invoice?')) {
      await removeInvoice(id)
      navigate('/')
    }
  }

  if (isEditing || id === 'new') {
    return (
      <div className="invoice-detail-page">
        <div className="page-header">
          <h1>{id === 'new' ? 'Create Invoice' : 'Edit Invoice'}</h1>
          <Button
            variant="secondary"
            onClick={() => setIsEditing(false)}
          >
            Cancel
          </Button>
        </div>
        <InvoiceForm
          invoice={currentInvoice}
          onSubmit={handleSave}
          onCancel={() => {
            if (id === 'new') {
              navigate('/')
            } else {
              setIsEditing(false)
            }
          }}
        />
      </div>
    )
  }

  return (
    <div className="invoice-detail-page">
      <div className="page-header">
        <Button variant="secondary" onClick={() => navigate('/')}>
          ← Back
        </Button>
      </div>
      <InvoiceDetail
        invoice={currentInvoice}
        onEdit={() => setIsEditing(true)}
        onDelete={handleDelete}
      />
    </div>
  )
}
