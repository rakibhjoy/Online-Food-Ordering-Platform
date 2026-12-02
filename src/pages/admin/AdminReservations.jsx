import React, { useState } from 'react';
import { Check, X, Plus, Users } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useToast } from '../../context/ToastContext';

export default function AdminReservations() {
  const { reservations, tables, updateReservationStatus, updateTableStatus, addTable } = useStore();
  const { showToast } = useToast();

  const [newTable, setNewTable] = useState({ number: '', capacity: 4, zone: 'Main Hearth' });

  const handleAddTable = (e) => {
    e.preventDefault();
    if (!newTable.number.trim()) return;
    addTable({ ...newTable, capacity: Number(newTable.capacity), status: 'available' });
    setNewTable({ number: '', capacity: 4, zone: 'Main Hearth' });
    showToast('New dining table added');
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-ink-900">
          Reservations &amp; Table Management
        </h1>
        <p className="text-sm text-stone-500">
          Approve guest bookings and monitor live dining room floor availability.
        </p>
      </div>

      {/* Reservations List */}
      <div className="card-surface overflow-hidden">
        <div className="border-b border-stone-200 px-6 py-4">
          <h2 className="font-serif text-2xl font-semibold text-ink-900">Booking Requests</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-stone-50 text-xs uppercase text-stone-500">
              <tr>
                <th className="px-5 py-3">Ref</th>
                <th className="px-5 py-3">Guest</th>
                <th className="px-5 py-3">Date &amp; Time</th>
                <th className="px-5 py-3">Party</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {reservations.map((r) => (
                <tr key={r.id}>
                  <td className="px-5 py-3.5 font-mono text-xs font-bold">{r.id}</td>
                  <td className="px-5 py-3.5">
                    <p className="font-semibold text-ink-900">{r.customerName}</p>
                    <p className="text-xs text-stone-500">{r.phone}</p>
                  </td>
                  <td className="px-5 py-3.5">
                    {r.date} at <strong>{r.time}</strong>
                  </td>
                  <td className="px-5 py-3.5">{r.guests} guests</td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                        r.status === 'confirmed'
                          ? 'bg-emerald-100 text-emerald-800'
                          : r.status === 'rejected'
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex gap-1.5">
                      <button
                        onClick={() => {
                          updateReservationStatus(r.id, 'confirmed');
                          showToast(`Confirmed booking ${r.id}`);
                        }}
                        className="rounded-lg bg-emerald-50 p-1.5 text-emerald-700 hover:bg-emerald-100"
                        title="Approve"
                      >
                        <Check className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => {
                          updateReservationStatus(r.id, 'rejected');
                          showToast(`Rejected booking ${r.id}`, 'info');
                        }}
                        className="rounded-lg bg-rose-50 p-1.5 text-rose-700 hover:bg-rose-100"
                        title="Reject"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Floor Table Management */}
      <div className="space-y-4">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <h2 className="font-serif text-2xl font-semibold text-ink-900">Dining Floor Tables</h2>
          <form onSubmit={handleAddTable} className="flex flex-wrap gap-2">
            <input
              required
              value={newTable.number}
              onChange={(e) => setNewTable({ ...newTable, number: e.target.value })}
              placeholder="Table # (e.g. T-07)"
              className="input-field w-32"
            />
            <input
              type="number"
              min="1"
              max="20"
              value={newTable.capacity}
              onChange={(e) => setNewTable({ ...newTable, capacity: e.target.value })}
              className="input-field w-24"
            />
            <input
              value={newTable.zone}
              onChange={(e) => setNewTable({ ...newTable, zone: e.target.value })}
              placeholder="Zone"
              className="input-field w-36"
            />
            <button type="submit" className="btn-dark">
              <Plus className="h-4 w-4" /> Add Table
            </button>
          </form>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {tables.map((t) => (
            <div key={t.id} className="card-surface p-4 text-center space-y-2">
              <p className="font-mono text-lg font-bold text-ink-900">{t.number}</p>
              <p className="text-xs text-stone-500">{t.zone}</p>
              <p className="inline-flex items-center gap-1 text-xs font-medium text-ink-700">
                <Users className="h-3.5 w-3.5" /> {t.capacity} seats
              </p>
              <select
                value={t.status}
                onChange={(e) => updateTableStatus(t.id, e.target.value)}
                className={`mt-2 w-full rounded-lg border px-2 py-1 text-xs font-semibold capitalize ${
                  t.status === 'available'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : t.status === 'reserved'
                    ? 'border-amber-200 bg-amber-50 text-amber-800'
                    : 'border-rose-200 bg-rose-50 text-rose-800'
                }`}
              >
                <option value="available">Available</option>
                <option value="reserved">Reserved</option>
                <option value="occupied">Occupied</option>
              </select>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

