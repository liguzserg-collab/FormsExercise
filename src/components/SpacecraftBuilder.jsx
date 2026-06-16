import React, { useState } from 'react'
import ItemForm from './ItemForm'
import InventoryDisplay from './InventoryDisplay'

export default function SpacecraftBuilder() {
  const [inventory, setInventory] = useState([])

  const handleAddItem = (newItem) => {
    const item = {
      id: Date.now(), // Simple unique ID generator
      ...newItem
    }
    setInventory([...inventory, item])
  }

  const handleDeleteItem = (id) => {
    setInventory(inventory.filter(item => item.id !== id))
  }

  return (
    <div className="spacecraft-builder">
      <h1 className="builder-title">🚀 Spacecraft Builder</h1>
      
      <div className="form-container">
        <ItemForm onAddItem={handleAddItem} />
      </div>

      <div className="inventory-section">
        <InventoryDisplay 
          inventory={inventory} 
          onDeleteItem={handleDeleteItem}
        />
      </div>
    </div>
  )
}
