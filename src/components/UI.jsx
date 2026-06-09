export function CoinBadge({ amount, size = 'md' }) {
  const sizes = { sm: 'text-xs px-2 py-1', md: 'text-sm px-3 py-1.5', lg: 'text-base px-4 py-2' };
  return (
    <span className={`inline-flex items-center gap-1 bg-yellow-400 text-yellow-900 font-extrabold rounded-full ${sizes[size]}`}>
      🪙 {amount}
    </span>
  );
}

export function DifficultyBadge({ difficulty }) {
  const map = {
    easy: { label: 'Oson', cls: 'bg-green-100 text-green-800' },
    medium: { label: "O'rta", cls: 'bg-yellow-100 text-yellow-800' },
    hard: { label: 'Qiyin', cls: 'bg-red-100 text-red-800' },
  };
  const { label, cls } = map[difficulty] || map.easy;
  return <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${cls}`}>{label}</span>;
}

export function LoadingDots() {
  return (
    <div className="flex items-center gap-1.5">
      <div className="w-2 h-2 bg-indigo-500 rounded-full dot-1" />
      <div className="w-2 h-2 bg-indigo-500 rounded-full dot-2" />
      <div className="w-2 h-2 bg-indigo-500 rounded-full dot-3" />
    </div>
  );
}

export function Notification({ msg, emoji }) {
  return (
    <div className="fixed bottom-6 right-6 bg-gray-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 slide-up z-50 font-semibold text-sm">
      <span>{emoji}</span> {msg}
    </div>
  );
}

export function Card({ children, className = '' }) {
  return (
    <div className={`bg-white rounded-2xl shadow-sm p-6 mb-5 ${className}`}>
      {children}
    </div>
  );
}

export function PageHeader({ title, subtitle, action }) {
  return (
    <div className="flex items-start justify-between mb-7">
      <div>
        <h1 className="text-2xl font-extrabold text-gray-900">{title}</h1>
        {subtitle && <p className="text-gray-500 text-sm mt-1">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function StatCard({ icon, label, value }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-5">
      <div className="text-2xl mb-2">{icon}</div>
      <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">{label}</div>
      <div className="text-3xl font-black text-gray-900 mt-1">{value}</div>
    </div>
  );
}

export function EmptyState({ emoji, text }) {
  return (
    <div className="text-center py-16">
      <div className="text-6xl mb-3">{emoji}</div>
      <p className="text-gray-400">{text}</p>
    </div>
  );
}

export function TabBar({ tabs, active, onChange }) {
  return (
    <div className="flex bg-gray-100 rounded-xl p-1 mb-5">
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${
            active === tab.id ? 'bg-white text-indigo-600 shadow' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
