import React, { useState } from 'react';
import { Plus, Pencil, Trash2, Star, Search } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useToast } from '../../context/ToastContext';
import Modal from '../../components/common/Modal';
import { formatCurrency } from '../../utils/formatters';

const EMPTY_FORM = {
  name: '',
  categoryId: 'cat-1',
  price: 18,
  description: '',
  image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80',
  ingredientsText: 'Fresh Herbs, Olive Oil, Sea Salt',
  dietaryText: 'Halal',
  prepTime: 15,
  available: true,
  featured: false,
  bestseller: false,
  specialOffer: false,
};

export default function AdminFood() {
  const { products, categories, settings, addProduct, updateProduct, deleteProduct } = useStore();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, categoryId: categories[0]?.id || 'cat-1' });
    setModalOpen(true);
  };

  const openEdit = (p) => {
    setEditingId(p.id);
    setForm({
      name: p.name,
      categoryId: p.categoryId,
      price: p.price,
      description: p.description,
      image: p.image,
      ingredientsText: (p.ingredients || []).join(', '),
      dietaryText: (p.dietary || []).join(', '),
      prepTime: p.prepTime || 15,
      available: p.available,
      featured: p.featured,
      bestseller: p.bestseller,
      specialOffer: p.specialOffer,
    });
    setModalOpen(true);
  };

  const handleImageFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setForm((f) => ({ ...f, image: reader.result }));
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      name: form.name,
      categoryId: form.categoryId,
      price: Number(form.price),
      description: form.description,
      image: form.image,
      ingredients: form.ingredientsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      dietary: form.dietaryText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      sizes: [
        { label: 'Regular', priceDelta: 0 },
        { label: 'Large', priceDelta: 5 },
      ],
      toppings: [{ label: 'Chef Extra Sauce', price: 2.0 }],
      prepTime: Number(form.prepTime) || 15,
      available: form.available,
      featured: form.featured,
      bestseller: form.bestseller,
      specialOffer: form.specialOffer,
    };

    if (editingId) {
      updateProduct(editingId, payload);
      showToast(`Updated "${payload.name}" — changes are live on the storefront`);
    } else {
      addProduct(payload);
      showToast(`Added "${payload.name}" to the live menu`);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-ink-900">Food Management</h1>
          <p className="text-sm text-stone-500">
            Changes sync immediately to the customer storefront menu.
          </p>
        </div>
        <button onClick={openAdd} className="btn-primary">
          <Plus className="h-4 w-4" /> Add New Dish
        </button>
      </div>

      <div className="relative max-w-sm">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search dishes..."
          className="input-field pl-10"
        />
      </div>

      <div className="card-surface overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-stone-50 text-xs uppercase text-stone-500">
              <tr>
                <th className="px-5 py-3">Dish</th>
                <th className="px-5 py-3">Category</th>
                <th className="px-5 py-3">Price</th>
                <th className="px-5 py-3">Available</th>
                <th className="px-5 py-3">Featured</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filtered.map((p) => {
                const cat = categories.find((c) => c.id === p.categoryId);
                return (
                  <tr key={p.id} className="hover:bg-stone-50/70">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <img
                          src={p.image}
                          alt={p.name}
                          className="h-11 w-11 rounded-lg object-cover"
                        />
                        <div>
                          <p className="font-semibold text-ink-900">{p.name}</p>
                          <p className="text-xs text-stone-500">{p.prepTime} mins prep</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-stone-600">{cat?.name || '—'}</td>
                    <td className="px-5 py-3.5 font-semibold text-ink-900">
                      {formatCurrency(p.price, settings.currencySymbol)}
                    </td>
                    <td className="px-5 py-3.5">
                      <button
                        onClick={() => {
                          updateProduct(p.id, { available: !p.available });
                          showToast(`${p.name} marked ${!p.available ? 'Available' : 'Sold Out'}`, 'info');
                        }}
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          p.available
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {p.available ? 'Available' : 'Sold Out'}
                      </button>
                    </td>
                    <td className="px-5 py-3.5">
                      <button
                        onClick={() => updateProduct(p.id, { featured: !p.featured })}
                        className={`rounded-lg p-1.5 ${
                          p.featured ? 'text-amber-500' : 'text-stone-300 hover:text-stone-500'
                        }`}
                        title="Toggle Featured"
                      >
                        <Star className={`h-4 w-4 ${p.featured ? 'fill-current' : ''}`} />
                      </button>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex gap-1.5">
                        <button
                          onClick={() => openEdit(p)}
                          className="rounded-lg border border-stone-200 p-1.5 text-stone-600 hover:bg-stone-100"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => {
                            deleteProduct(p.id);
                            showToast(`Deleted "${p.name}"`, 'info');
                          }}
                          className="rounded-lg border border-stone-200 p-1.5 text-rose-600 hover:bg-rose-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Food Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Dish' : 'Add New Dish'}
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-stone-700">Dish Name *</label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="input-field mt-1"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-stone-700">Category *</label>
              <select
                value={form.categoryId}
                onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                className="input-field mt-1"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-stone-700">
                Price ({settings.currencySymbol}) *
              </label>
              <input
                type="number"
                step="0.5"
                min="1"
                required
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="input-field mt-1"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-stone-700">Prep Time (mins)</label>
              <input
                type="number"
                min="1"
                value={form.prepTime}
                onChange={(e) => setForm({ ...form, prepTime: e.target.value })}
                className="input-field mt-1"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-stone-700">Description *</label>
            <textarea
              required
              rows={2}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="input-field mt-1"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-stone-700">Image URL</label>
              <input
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                className="input-field mt-1"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-stone-700">Or Upload Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageFile}
                className="mt-1.5 block w-full text-xs text-stone-500 file:mr-3 file:rounded-lg file:border-0 file:bg-cream-200 file:px-3 file:py-2 file:text-xs file:font-semibold"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-stone-700">
                Ingredients (comma-separated)
              </label>
              <input
                value={form.ingredientsText}
                onChange={(e) => setForm({ ...form, ingredientsText: e.target.value })}
                className="input-field mt-1"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-stone-700">
                Dietary Tags (comma-separated)
              </label>
              <input
                value={form.dietaryText}
                onChange={(e) => setForm({ ...form, dietaryText: e.target.value })}
                className="input-field mt-1"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-5 pt-2 text-xs font-medium text-ink-800">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.available}
                onChange={(e) => setForm({ ...form, available: e.target.checked })}
              />
              Available
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              />
              Featured on Homepage
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.bestseller}
                onChange={(e) => setForm({ ...form, bestseller: e.target.checked })}
              />
              Best Seller
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.specialOffer}
                onChange={(e) => setForm({ ...form, specialOffer: e.target.checked })}
              />
              Today’s Special
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-3">
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {editingId ? 'Save Changes' : 'Add Dish'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

