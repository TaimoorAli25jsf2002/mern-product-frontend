import React, { useEffect, useState } from 'react'
import ProductForm from './components/ProductForm'
import ProductTable from './components/ProductTable'
import API from './services/api'

export default function App() {
  const [products, setProducts] = useState([])
  const [editing, setEditing] = useState(null)
  const [loading, setLoading] = useState(false)

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const res = await API.get('/api/products')
      setProducts(res.data)
    } catch (err) {
      console.error('Failed to fetch products', err)
      alert('Failed to fetch products — check console')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  const handleAdd = async (product) => {
    try {
      const res = await API.post('/api/products', product)
      setProducts(prev => [res.data, ...prev])
    } catch (err) {
      console.error(err)
      alert('Failed to add product')
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this product?')) return
    try {
      await API.delete(`/api/products/${id}`)
      setProducts(prev => prev.filter(p => p._id !== id))
    } catch (err) {
      console.error(err)
      alert('Failed to delete')
    }
  }

  const handleStartEdit = (product) => setEditing(product)

  const handleCancelEdit = () => setEditing(null)

  const handleUpdate = async (id, data) => {
    try {
      const res = await API.put(`/api/products/${id}`, data)
      setProducts(prev => prev.map(p => p._id === id ? res.data : p))
      setEditing(null)
    } catch (err) {
      console.error(err)
      alert('Failed to update')
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-semibold mb-4">Product Manager</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded-lg shadow">
          <ProductForm onAdd={handleAdd} editing={editing} onUpdate={handleUpdate} onCancel={handleCancelEdit} />
        </div>

        <div className="bg-white p-4 rounded-lg shadow md:col-span-1">
          {loading ? (
            <div>Loading products...</div>
          ) : (
            <ProductTable products={products} onDelete={handleDelete} onEdit={handleStartEdit} />
          )}
        </div>
      </div>
    </div>
  )
}