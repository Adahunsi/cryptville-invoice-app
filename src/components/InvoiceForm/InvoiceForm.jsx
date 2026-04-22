import React, { useState } from 'react'
import { Input } from '../ui/Input'
import { Button } from '../ui/Button'
import './InvoiceForm.css'

export const InvoiceForm = ({ invoice, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState(
    invoice || {
      id: '',
      clientName: '',
      clientEmail: '',
      date: new Date().toISOString().split('T')[0],
      dueDate: '',
      status: 'pending',
      items: [{ description: '', quantity: 1, price: 0 }],
      total: 0,
    }
  )

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleItemChange = (index, field, value) => {
    const newItems = [...formData.items]
    newItems[index][field] = value

    const total = newItems.reduce(
      (sum, item) => sum + (parseFloat(item.quantity) || 0) * (parseFloat(item.price) || 0),
      0
    )

    setFormData((prev) => ({
      ...prev,
      items: newItems,
      total,
    }))
  }

  const addItem = () => {
    setFormData((prev) => ({
      ...prev,
      items: [...prev.items, { description: '', quantity: 1, price: 0 }],
    }))
  }

  const removeItem = (index) => {
    const newItems = formData.items.filter((_, i) => i !== index)
    const total = newItems.reduce(
      (sum, item) => sum + (parseFloat(item.quantity) || 0) * (parseFloat(item.price) || 0),
      0
    )

    setFormData((prev) => ({
      ...prev,
      items: newItems,
      total,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="invoice-form">
      <div className="form-section">
        <h2>Invoice Details</h2>

        <Input
          label="Invoice ID"
          type="text"
          name="id"
          value={formData.id}
          onChange={handleInputChange}
          required
          disabled={!!invoice}
        />

        <Input
          label="Date"
          type="date"
          name="date"
          value={formData.date}
          onChange={handleInputChange}
          required
        />

        <Input
          label="Due Date"
          type="date"
          name="dueDate"
          value={formData.dueDate}
          onChange={handleInputChange}
          required
        />

        <div className="input-wrapper">
          <label className="input-label">Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleInputChange}
            className="input"
          >
            <option value="pending">Pending</option>
            <option value="paid">Paid</option>
            <option value="overdue">Overdue</option>
          </select>
        </div>
      </div>

      <div className="form-section">
        <h2>Client Information</h2>

        <Input
          label="Client Name"
          type="text"
          name="clientName"
          value={formData.clientName}
          onChange={handleInputChange}
          required
        />

        <Input
          label="Client Email"
          type="email"
          name="clientEmail"
          value={formData.clientEmail}
          onChange={handleInputChange}
          required
        />
      </div>

      <div className="form-section">
        <h2>Items</h2>

        {formData.items.map((item, index) => (
          <div key={index} className="item-row">
            <Input
              label="Description"
              type="text"
              value={item.description}
              onChange={(e) =>
                handleItemChange(index, 'description', e.target.value)
              }
              required
            />

            <Input
              label="Quantity"
              type="number"
              value={item.quantity}
              onChange={(e) =>
                handleItemChange(index, 'quantity', e.target.value)
              }
              min="1"
              required
            />

            <Input
              label="Price"
              type="number"
              value={item.price}
              onChange={(e) =>
                handleItemChange(index, 'price', e.target.value)
              }
              min="0"
              step="0.01"
              required
            />

            {formData.items.length > 1 && (
              <Button
                type="button"
                variant="danger"
                size="sm"
                onClick={() => removeItem(index)}
              >
                Remove
              </Button>
            )}
          </div>
        ))}

        <Button type="button" variant="secondary" onClick={addItem}>
          Add Item
        </Button>
      </div>

      <div className="form-total">
        <h3>Total: ${formData.total.toFixed(2)}</h3>
      </div>

      <div className="form-actions">
        <Button type="submit" variant="primary">
          Save Invoice
        </Button>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  )
}
