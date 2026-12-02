import React, { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useToast } from '../../context/ToastContext';
import Modal from '../../components/common/Modal';

export default function AdminCategories() {
  const { categories, products, addCategory, updateCategory, deleteCategory } = useStore();
  const { showToast } = useToast();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    name: '',
    description: '',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
    order: 1,
  });

  const sorted = [...categories].sort((a, b) => (a.order || 0) - (b.order || 0));

  const openAdd = () => {
    setEditingId(null);
    setForm({
      name: '',
      description: '',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
      order: categories.length + 1,
    });
    setModalOpen(true);
  };

  const openEdit = (cat) => {
    setEditingId(cat.id);
    setForm({
      name: cat.name,
      description: cat.description,
      image: cat.image,
      order: cat.order || 1,
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = { ...form, order: Number(form.order) || 1 };
    if (editingId) {
      updateCategory(editingId, payload);
      showToast(`Category "${payload.name}" updated`);
    } else {
      addCategory(payload);
      showToast(`Category "${payload.name}" added`);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-ink-900">Category Management</h1>
          <p className="text-sm text-stone-500">Organize menu sections and storefront display order.</p>
        </div>
        <button onClick={openAdd} className="btn-primary">
          <Plus className="h-4 w-4" /> Add Category
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {sorted.map((cat) => {
          const itemCount = products.filter((p) => p.categoryId === cat.id).length;
          return (
            <div key={cat.id} className="card-surface overflow-hidden">
              <div className="relative h-36">
                <img src={cat.image} alt={cat.name} className="h-full w-full object-cover" />
                <span className="absolute left-3 top-3 rounded-full bg-ink-900/85 px-2.5 py-0.5 text-xs font-bold text-white">
                  Order #{cat.order}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-ink-900">{cat.name}</h3>
                    <p className="text-xs text-stone-500">{itemCount} dishes</p>
                  </div>
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => openEdit(cat)}
                      className="rounded-lg border border-stone-200 p-1.5 text-stone-600 hover:bg-stone-100"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => {
                        deleteCategory(cat.id);
                        showToast(`Removed category "${cat.name}"`, 'info');
                      }}
                      className="rounded-lg border border-stone-200 p-1.5 text-rose-600 hover:bg-rose-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <p className="mt-2 text-xs text-stone-600">{cat.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Category' : 'Add Category'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-stone-700">Category Name *</label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="input-field mt-1"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-stone-700">Description</label>
            <textarea
              rows={2}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="input-field mt-1"
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-2">
              <label className="text-xs font-semibold text-stone-700">Image URL</label>
              <input
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                className="input-field mt-1"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-stone-700">Display Order</label>
              <input
                type="number"
                min="1"
                value={form.order}
                onChange={(e) => setForm({ ...form, order: e.target.value })}
                className="input-field mt-1"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Save Category
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

