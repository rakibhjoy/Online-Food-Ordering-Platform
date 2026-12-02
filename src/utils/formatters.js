export function formatCurrency(amount, currencySymbol = '৳') {
  const num = Number(amount) || 0;
  const isWhole = Number.isInteger(num);
  return `${currencySymbol}${num.toLocaleString('en-IN', {
    minimumFractionDigits: isWhole ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

export function generateOrderId() {
  const date = new Date();
  const y = String(date.getFullYear()).slice(-2);
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `SH-${y}${m}${d}-${rand}`;
}

export function generateReservationCode() {
  const rand = Math.floor(10000 + Math.random() * 90000);
  return `RES-${rand}`;
}

export function formatDateTime(isoString) {
  if (!isoString) return '—';
  const date = new Date(isoString);
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function formatDateOnly(isoString) {
  if (!isoString) return '—';
  const date = new Date(isoString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export const ORDER_STATUS_FLOW = [
  { key: 'placed', label: 'Order Placed', description: 'We have received your order.' },
  { key: 'confirmed', label: 'Order Confirmed', description: 'Restaurant confirmed your order.' },
  { key: 'preparing', label: 'Preparing', description: 'Chefs are cooking your dishes fresh.' },
  { key: 'ready', label: 'Ready', description: 'Packed and ready for handoff.' },
  { key: 'out_for_delivery', label: 'Out for Delivery', description: 'Your rider is on the way.' },
  { key: 'delivered', label: 'Delivered', description: 'Enjoy your meal!' },
];

export const ORDER_STATUS_BADGES = {
  placed: 'bg-amber-100 text-amber-800 border-amber-200',
  confirmed: 'bg-sky-100 text-sky-800 border-sky-200',
  preparing: 'bg-orange-100 text-orange-800 border-orange-200',
  ready: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  out_for_delivery: 'bg-purple-100 text-purple-800 border-purple-200',
  delivered: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  cancelled: 'bg-rose-100 text-rose-800 border-rose-200',
  refunded: 'bg-stone-200 text-stone-700 border-stone-300',
};

export const PAYMENT_METHOD_LABELS = {
  cod: 'Cash on Delivery',
  bkash: 'bKash (Demo)',
  nagad: 'Nagad (Demo)',
  sslcommerz: 'SSLCommerz (Demo)',
  card: 'Card Payment (Tokenized Demo)',
};
