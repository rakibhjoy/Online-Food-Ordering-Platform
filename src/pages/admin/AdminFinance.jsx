import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useStore } from '../../context/StoreContext';
import { useToast } from '../../context/ToastContext';
import { SALES_ANALYTICS_DATA } from '../../data/seedData';
import { formatCurrency } from '../../utils/formatters';

export default function AdminFinance() {
  const { orders, expenses, settings, addExpense, deleteExpense } = useStore();
  const { showToast } = useToast();

  const [period, setPeriod] = useState('daily'); // daily | weekly | monthly
  const [expForm, setExpForm] = useState({
    title: '',
    category: 'Ingredients',
    amount: '',
    date: new Date().toISOString().slice(0, 10),
    notes: '',
  });

  const periodData = SALES_ANALYTICS_DATA[period];
  const periodRevenue = periodData.reduce((sum, d) => sum + d.revenue, 0);
  const totalExpenses = expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
  const netProfit = periodRevenue - totalExpenses;

  const handleAddExpense = (e) => {
    e.preventDefault();
    if (!expForm.title.trim() || !expForm.amount) return;
    addExpense({ ...expForm, amount: Number(expForm.amount) });
    showToast('Expense recorded');
    setExpForm({
      title: '',
      category: 'Ingredients',
      amount: '',
      date: new Date().toISOString().slice(0, 10),
      notes: '',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-ink-900">Financial Management</h1>
          <p className="text-sm text-stone-500">
            Sales reports, expense ledger, payment history, and profit &amp; loss overview.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-stone-200 bg-white p-1">
          {['daily', 'weekly', 'monthly'].map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`rounded-lg px-4 py-1.5 text-xs font-semibold capitalize transition-colors ${
                period === p ? 'bg-ink-900 text-white' : 'text-stone-600 hover:text-ink-900'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* P&L Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="card-surface p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">
            {period} Gross Revenue
          </p>
          <p className="mt-1 text-3xl font-bold text-ink-900">
            {formatCurrency(periodRevenue, settings.currencySymbol)}
          </p>
        </div>
        <div className="card-surface p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">
            Recorded Expenses
          </p>
          <p className="mt-1 text-3xl font-bold text-rose-600">
            {formatCurrency(totalExpenses, settings.currencySymbol)}
          </p>
        </div>
        <div className="card-surface p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">
            Estimated Net Profit
          </p>
          <p
            className={`mt-1 text-3xl font-bold ${
              netProfit >= 0 ? 'text-emerald-700' : 'text-rose-700'
            }`}
          >
            {formatCurrency(netProfit, settings.currencySymbol)}
          </p>
        </div>
      </div>

      {/* Sales Bar Chart */}
      <div className="card-surface p-6">
        <h2 className="mb-4 font-serif text-2xl font-semibold text-ink-900 capitalize">
          {period} Revenue Breakdown
        </h2>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={periodData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E7E5E4" />
              <XAxis dataKey="label" stroke="#78716C" fontSize={12} />
              <YAxis stroke="#78716C" fontSize={12} />
              <Tooltip />
              <Bar dataKey="revenue" fill="#C2410C" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Expenses Ledger & Payment History */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="card-surface p-6 lg:col-span-7 space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-ink-900">Expense Management</h2>
          <form onSubmit={handleAddExpense} className="grid grid-cols-1 gap-2.5 sm:grid-cols-4">
            <input
              required
              value={expForm.title}
              onChange={(e) => setExpForm({ ...expForm, title: e.target.value })}
              placeholder="Expense title"
              className="input-field sm:col-span-2"
            />
            <select
              value={expForm.category}
              onChange={(e) => setExpForm({ ...expForm, category: e.target.value })}
              className="input-field"
            >
              <option>Ingredients</option>
              <option>Utilities</option>
              <option>Packaging</option>
              <option>Payroll</option>
              <option>Marketing</option>
            </select>
            <input
              type="number"
              required
              min="1"
              value={expForm.amount}
              onChange={(e) => setExpForm({ ...expForm, amount: e.target.value })}
              placeholder="Amount"
              className="input-field"
            />
            <button type="submit" className="btn-dark sm:col-span-4">
              <Plus className="h-4 w-4" /> Record Expense
            </button>
          </form>

          <div className="divide-y divide-stone-100">
            {expenses.map((exp) => (
              <div key={exp.id} className="flex items-center justify-between py-3 text-sm">
                <div>
                  <p className="font-semibold text-ink-900">{exp.title}</p>
                  <p className="text-xs text-stone-500">
                    {exp.category} • {exp.date}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-bold text-rose-600">
                    -{formatCurrency(exp.amount, settings.currencySymbol)}
                  </span>
                  <button
                    onClick={() => deleteExpense(exp.id)}
                    className="text-stone-400 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card-surface p-6 lg:col-span-5">
          <h2 className="font-serif text-2xl font-semibold text-ink-900">Recent Payment History</h2>
          <div className="mt-4 divide-y divide-stone-100">
            {orders.slice(0, 8).map((o) => (
              <div key={o.id} className="flex items-center justify-between py-3 text-sm">
                <div>
                  <p className="font-mono text-xs font-bold text-ink-900">{o.id}</p>
                  <p className="text-xs text-stone-500 capitalize">
                    {o.paymentMethod} • {o.paymentStatus}
                  </p>
                </div>
                <span className="font-bold text-ink-900">
                  {formatCurrency(o.total, settings.currencySymbol)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

