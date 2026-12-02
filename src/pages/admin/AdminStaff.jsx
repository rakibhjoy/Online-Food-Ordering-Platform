import React, { useState } from 'react';
import { Plus, Trash2, Shield } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useToast } from '../../context/ToastContext';

export default function AdminStaff() {
  const { users, addUser, deleteUser } = useStore();
  const { showToast } = useToast();

  const staffMembers = users.filter((u) => ['admin', 'kitchen', 'delivery'].includes(u.role));

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: 'staff123',
    role: 'kitchen',
    title: 'Line Chef',
  });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    addUser(form);
    showToast(`Created ${form.role} account for ${form.name}`);
    setForm({ name: '', email: '', phone: '', password: 'staff123', role: 'kitchen', title: 'Line Chef' });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-ink-900">Staff &amp; Role Management</h1>
        <p className="text-sm text-stone-500">
          Create staff accounts and assign role-based portal permissions.
        </p>
      </div>

      <form onSubmit={handleAdd} className="card-surface p-6 space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-ink-900">Add Staff Member</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <input
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Full Name"
            className="input-field"
          />
          <input
            required
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="Work Email"
            className="input-field"
          />
          <input
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="Phone"
            className="input-field"
          />
          <select
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            className="input-field"
          >
            <option value="admin">Admin / Manager</option>
            <option value="kitchen">Kitchen Staff</option>
            <option value="delivery">Delivery Rider</option>
          </select>
          <input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Job Title"
            className="input-field"
          />
        </div>
        <button type="submit" className="btn-primary">
          <Plus className="h-4 w-4" /> Create Staff Account
        </button>
      </form>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {staffMembers.map((s) => (
          <div key={s.id} className="card-surface p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1 rounded-full bg-cream-200 px-2.5 py-0.5 text-xs font-bold uppercase text-ink-800">
                  <Shield className="h-3 w-3 text-ember-600" /> {s.role}
                </span>
                {s.id !== 'user-admin-1' && (
                  <button
                    onClick={() => {
                      deleteUser(s.id);
                      showToast(`Removed staff account ${s.name}`, 'info');
                    }}
                    className="text-stone-400 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
              <h3 className="mt-3 font-serif text-2xl font-semibold text-ink-900">{s.name}</h3>
              <p className="text-xs font-medium text-ember-700">{s.title || s.role}</p>
              <p className="mt-2 text-xs text-stone-500">{s.email}</p>
              <p className="text-xs text-stone-500">{s.phone}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

