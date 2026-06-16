import React, { useState } from 'react'

export default function ItemForm({ onAddItem }) {
  const [formData, setFormData] = useState({
    name: '',
    quantity: '',
    purpose: ''
  })

  const [errors, setErrors] = useState({
    name: false,
    quantity: false,
    purpose: false
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: false
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {
      name: formData.name.trim() === '',
      quantity: formData.quantity.trim() === '',
      purpose: formData.purpose.trim() === ''
    }
    setErrors(newErrors)
    return !Object.values(newErrors).some(error => error === true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (validateForm()) {
      onAddItem({
        name: formData.name.trim(),
        quantity: parseInt(formData.quantity, 10),
        purpose: formData.purpose.trim()
      })
      
      // Clear form on successful submission
      setFormData({
        name: '',
        quantity: '',
        purpose: ''
      })
      setErrors({
        name: false,
        quantity: false,
        purpose: false
      })
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2 style={{ marginBottom: '20px', color: '#2d3748' }}>Add New Item</h2>
      
      <div className="form-group">
        <label htmlFor="name">Item Name *</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="e.g., Solar Panel"
          className={errors.name ? 'error' : ''}
        />
        <div className={`error-message ${errors.name ? 'show' : ''}`}>
          Item name is required
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="quantity">Quantity *</label>
        <input
          type="number"
          id="quantity"
          name="quantity"
          value={formData.quantity}
          onChange={handleChange}
          placeholder="e.g., 5"
          min="1"
          className={errors.quantity ? 'error' : ''}
        />
        <div className={`error-message ${errors.quantity ? 'show' : ''}`}>
          Quantity is required
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="purpose">Purpose *</label>
        <textarea
          id="purpose"
          name="purpose"
          value={formData.purpose}
          onChange={handleChange}
          placeholder="e.g., Generates power for the spacecraft systems"
          className={errors.purpose ? 'error' : ''}
        />
        <div className={`error-message ${errors.purpose ? 'show' : ''}`}>
          Purpose is required
        </div>
      </div>

      <button type="submit" className="btn-primary">
        Add Item to Inventory
      </button>
    </form>
  )
}
