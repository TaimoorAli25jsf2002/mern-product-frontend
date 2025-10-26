import React, { useEffect, useState } from 'react'

export default function ProductForm({ onAdd, editing, onUpdate, onCancel }) {
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [category, setCategory] = useState('')

  useEffect(() => {
    if (editing) {
      setName(editing.name || '')
      setPrice(editing.price ?? '')
      setCategory(editing.category || '')
    } else {
      setName('')
      setPrice('')
      setCategory('')
    }
  }, [editing])

  const handleSubmit = (e) => {
    e.preventDefault()
    const parsedPrice = parseFloat(price)
    if (!name.trim()) return alert('Name required')
    if (Number.isNaN(parsedPrice) || parsedPrice < 0) return alert('Price must be a non-negative number')
    if (!category.trim()) return alert('Category required')

    const payload = { name: name.trim(), price: parsedPrice, category: category.trim() }

    if (editing) {
      onUpdate(editing._id, payload)
    } else {
      onAdd(payload)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="text-xl font-medium mb-3">{editing ? 'Edit Product' : 'Add Product'}</h2>

      <label className="block mb-2">
        <span className="text-sm">Name</span>
        <input value={name} onChange={e => setName(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring focus:ring-opacity-50 p-2" />
      </label>

      <label className="block mb-2">
        <span className="text-sm">Price</span>
        <input value={price} onChange={e => setPrice(e.target.value)} type="number" step="0.01" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring focus:ring-opacity-50 p-2" />
      </label>

      <label className="block mb-4">
        <span className="text-sm">Category</span>
        <input value={category} onChange={e => setCategory(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring focus:ring-opacity-50 p-2" />
      </label>

      <div className="flex gap-2">
        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">{editing ? 'Save' : 'Add'}</button>
        {editing ? (
          <button type="button" onClick={onCancel} className="px-4 py-2 bg-gray-200 rounded">Cancel</button>
        ) : null}
      </div>
    </form>
  )
}