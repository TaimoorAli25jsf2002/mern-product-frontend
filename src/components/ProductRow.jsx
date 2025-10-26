import React from 'react'

export default function ProductRow({ product, onDelete, onEdit }) {
  return (
    <tr>
      <td className="px-3 py-2 text-sm">{product.name}</td>
      <td className="px-3 py-2 text-sm">{Number(product.price).toFixed(2)}</td>
      <td className="px-3 py-2 text-sm">{product.category}</td>
      <td className="px-3 py-2 text-sm text-right">
        <div className="inline-flex items-center gap-2">
          <button onClick={() => onEdit(product)} className="px-3 py-1 bg-yellow-400 rounded text-sm">Edit</button>
          <button onClick={() => onDelete(product._id)} className="px-3 py-1 bg-red-500 text-white rounded text-sm">Delete</button>
        </div>
      </td>
    </tr>
  )
}