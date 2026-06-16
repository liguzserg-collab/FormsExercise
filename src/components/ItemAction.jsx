import React from 'react'

export default function ItemAction({ itemId, onDelete }) {
  const handleDelete = () => {
    onDelete(itemId)
  }

  return (
    <div className="item-actions">
      <button 
        type="button"
        className="btn-danger"
        onClick={handleDelete}
      >
        🗑️ Delete
      </button>
    </div>
  )
}
