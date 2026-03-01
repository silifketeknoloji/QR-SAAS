'use client';

const FILTERS = [
  { key: 'active', label: 'Aktif' },
  { key: 'all', label: 'Tumu' },
  { key: 'PENDING', label: 'Bekleyen' },
  { key: 'PREPARING', label: 'Hazirlanan' },
  { key: 'READY', label: 'Hazir' },
  { key: 'SERVED', label: 'Servis Edildi' },
  { key: 'CANCELLED', label: 'Iptal' },
];

interface OrderFiltersProps {
  active: string;
  onChange: (filter: string) => void;
}

export function OrderFilters({ active, onChange }: OrderFiltersProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {FILTERS.map((f) => (
        <button
          key={f.key}
          onClick={() => onChange(f.key)}
          className={`shrink-0 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
            active === f.key
              ? 'bg-red-500 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
