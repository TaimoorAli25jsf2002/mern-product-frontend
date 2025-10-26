import React from 'react'
import ProductRow from './ProductRow'

export default function ProductTable({ products, onDelete, onEdit }) {
  if (!products || products.length === 0) return <div>No products yet.</div>

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-3 py-2 text-left text-sm font-medium">Name</th>
            <th className="px-3 py-2 text-left text-sm font-medium">Price</th>
            <th className="px-3 py-2 text-left text-sm font-medium">Category</th>
            <th className="px-3 py-2 text-right text-sm font-medium">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-100">
          {products.map(p => (
            <ProductRow key={p._id} product={p} onDelete={onDelete} onEdit={onEdit} />
          ))}
        </tbody>
      </table>
    </div>
  )
}