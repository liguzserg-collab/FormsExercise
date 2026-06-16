import React from 'react'

export default function ItemCard({ item }) {
  return (
    <>
      <div>
        <div className="item-name">{item.name}</div>
        <div className="item-quantity">Qty: {item.quantity}</div>
      </div>
      <div className="item-purpose">
        <div className="item-purpose-label">Purpose:</div>
        <div>{item.purpose}</div>
      </div>
    </>
  )
}
