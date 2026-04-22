import React from 'react'
import { useNavigate } from 'react-router-dom'
import './InvoiceList.css'

export const InvoiceList = ({ invoices, onDelete }) => {
  const navigate = useNavigate()

  return (
    <div className="invoice-list">
      {invoices.map((invoice) => (
        <div
          key={invoice.id}
          className="invoice-card"
          onClick={() => navigate(`/invoice/${invoice.id}`)}
        >
          <div className="invoice-card-header">
            <h3>{invoice.id}</h3>
            <span className="invoice-status">{invoice.status}</span>
          </div>
          <p className="invoice-client">{invoice.clientName}</p>
          <div className="invoice-card-footer">
            <span className="invoice-amount">${invoice.total}</span>
            <button
              onClick={(e) => {
                e.stopPropagation()
                onDelete(invoice.id)
              }}
              className="invoice-delete-btn"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
