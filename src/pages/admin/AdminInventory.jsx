import React, { useState } from 'react';
import { Plus, Minus, AlertTriangle, Trash2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useToast } from '../../context/ToastContext';
import Modal from '../../components/common/Modal';
import { formatCurrency, formatDateTime } from '../../utils/formatters';

export default function AdminInventory() {
  const { inventory, settings, addInventoryItem, updateInventoryStock, deleteInventoryItem } =
    useStore();
  const { showToast } = useToast();

  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    category: 'Proteins',
    quantity: 10,
    unit: 'kg',
    minThreshold: 5,
    costPerUnit: 12,
  });

  const lowStockCount = inventory.filter((i) => i.quantity <= i.minThreshold).length;

  const handleAdd = (e) => {
    e.preventDefault();
    addInventoryItem({
      ...form,
      quantity: Number(form.quantity),
      minThreshold: Number(form.minThreshold),
      costPerUnit: Number(form.costPerUnit),
    });
    showToast(`Added "${form.name}" to inventory`);
    setModalOpen(false);
    setForm({ name: '', category: 'Proteins', quantity: 10, unit: 'kg', minThreshold: 5, costPerUnit: 12 });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-ink-900">Inventory Management</h1>
          <p className="text-sm text-stone-500">
            Track raw ingredients, low-stock alerts, and stock usage.
          </p>
        </div>
        <button onClick={() => setModalOpen(true)} className="btn-primary">
          <Plus className="h-4 w-4" /> Add Ingredient
        </button>
      </div>

      {lowStockCount > 0 && (
        <div className="flex items-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-5 py-3 text-sm font-medium text-rose-800">
          <AlertTriangle className="h-4 w-4 shrink-0" />
          {lowStockCount} ingredient(s) need restocking soon.
        </div>
      )}

      <div className="card-surface overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-stone-50 text-xs uppercase text-stone-500">
              <tr>
                <th className="px-5 py-3">Ingredient</th>
                <th className="px-5 py-3">Category</th>
                <th className="px-5 py-3">Stock Level</th>
                <th className="px-5 py-3">Alert Threshold</th>
                <th className="px-5 py-3">Unit Cost</th>
                <th className="px-5 py-3">Last Updated</th>
                <th className="px-5 py-3 text-right">Adjust</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {inventory.map((item) => {
                const isLow = item.quantity <= item.minThreshold;
                return (
                  <tr key={item.id} className={isLow ? 'bg-rose-50/40' : ''}>
                    <td className="px-5 py-3.5 font-semibold text-ink-900">
                      {item.name}
                      {isLow && (
                        <span className="ml-2 rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-700">
                          LOW STOCK
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-3.5 text-stone-600">{item.category}</td>
                    <td className="px-5 py-3.5 font-bold text-ink-900">
                      {item.quantity} {item.unit}
                    </td>
                    <td className="px-5 py-3.5 text-stone-500">
                      {item.minThreshold} {item.unit}
                    </td>
                    <td className="px-5 py-3.5 text-stone-600">
                      {formatCurrency(item.costPerUnit, settings.currencySymbol)}/{item.unit}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-stone-500">
                      {formatDateTime(item.lastUpdated)}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => updateInventoryStock(item.id, -1)}
                          className="rounded-lg border border-stone-200 bg-white p-1.5 hover:bg-stone-100"
                          title="Record usage (-1)"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => updateInventoryStock(item.id, 5)}
                          className="rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                        >
                          +5 Restock
                        </button>
                        <button
                          onClick={() => {
                            deleteInventoryItem(item.id);
                            showToast(`Removed ${item.name}`, 'info');
                          }}
                          className="rounded-lg border border-stone-200 bg-white p-1.5 text-rose-600 hover:bg-rose-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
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

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Add Ingredient">
        <form onSubmit={handleAdd} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <label className="text-xs font-semibold text-stone-700">Ingredient Name *</label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="input-field mt-1"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-stone-700">Category</label>
              <input
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="input-field mt-1"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-stone-700">Unit (kg, pcs, L)</label>
              <input
                value={form.unit}
                onChange={(e) => setForm({ ...form, unit: e.target.value })}
                className="input-field mt-1"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-stone-700">Initial Quantity</label>
              <input
                type="number"
                value={form.quantity}
                onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                className="input-field mt-1"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-stone-700">Low-Stock Alert At</label>
              <input
                type="number"
                value={form.minThreshold}
                onChange={(e) => setForm({ ...form, minThreshold: e.target.value })}
                className="input-field mt-1"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Add Item
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

