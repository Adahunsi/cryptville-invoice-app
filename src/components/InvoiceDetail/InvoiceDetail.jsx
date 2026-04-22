import React from 'react'
import './InvoiceDetail.css'

export const InvoiceDetail = ({ invoice, onEdit, onDelete }) => {
  if (!invoice) {
    return <div className="invoice-detail">No invoice selected</div>
  }

  return (
    <div className="invoice-detail">
      <div className="invoice-detail-header">
        <h1>{invoice.id}</h1>
        <div className="invoice-detail-actions">
          <button onClick={onEdit} className="btn-edit">
            Edit
          </button>
          <button onClick={onDelete} className="btn-delete">
            Delete
          </button>
        </div>
      </div>

      <div className="invoice-detail-content">
        <section className="detail-section">
          <h2>Invoice Information</h2>
          <p>
            <strong>Status:</strong> {invoice.status}
          </p>
          <p>
            <strong>Date:</strong> {invoice.date}
          </p>
          <p>
            <strong>Due Date:</strong> {invoice.dueDate}
          </p>
        </section>

        <section className="detail-section">
          <h2>Client Information</h2>
          <p>
            <strong>Name:</strong> {invoice.clientName}
          </p>
          <p>
            <strong>Email:</strong> {invoice.clientEmail}
          </p>
        </section>

        <section className="detail-section">
          <h2>Items</h2>
          <table className="invoice-items-table">
            <thead>
              <tr>
                <th>Description</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items?.map((item, idx) => (
                <tr key={idx}>
                  <td>{item.description}</td>
                  <td>{item.quantity}</td>
                  <td>${item.price}</td>
                  <td>${(item.quantity * item.price).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="detail-section">
          <h2>Total: ${invoice.total?.toFixed(2)}</h2>
        </section>
      </div>
    </div>
  )
}
