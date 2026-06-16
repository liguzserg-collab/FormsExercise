import React from 'react'
import ItemCard from './ItemCard'
import ItemAction from './ItemAction'

export default function InventoryDisplay({ inventory, onDeleteItem }) {
  return (
    <div>
      <h2 className="inventory-title">📦 Inventory</h2>
      
      {inventory.length === 0 ? (
        <div className="inventory-empty">
          <div className="inventory-empty-icon">📭</div>
          <div className="inventory-empty-text">
            No items in inventory yet. Add your first item to get started!
          </div>
        </div>
      ) : (
        <div className="inventory-grid">
          {inventory.map(item => (
            <div key={item.id} className="item-card">
              <div className="item-card-header">
                <ItemCard item={item} />
              </div>
              <ItemAction 
                itemId={item.id} 
                onDelete={onDeleteItem}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
