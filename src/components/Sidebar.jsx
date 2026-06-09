export default function Sidebar({ user, navItems, page, setPage, onLogout, familyCode, coins }) {
  return (
    <div className="w-64 bg-gray-900 text-white flex flex-col fixed left-0 top-0 bottom-0 overflow-y-auto">
      {/* Logo */}
      <div className="px-5 py-6 border-b border-white/10">
        <div className="text-xl font-black tracking-tight">
          Koin<span className="text-yellow-400">Bola</span> 🪙
        </div>
        {/* User */}
        <div className="flex items-center gap-3 mt-4">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-base"
            style={{ background: user.role === 'parent' ? 'rgba(118,75,162,0.4)' : 'rgba(102,126,234,0.4)', color: user.role === 'parent' ? '#c084fc' : '#818cf8' }}
          >
            {user.avatar}
          </div>
          <div>
            <div className="text-sm font-semibold">{user.name}</div>
            <div className="text-xs text-gray-400">{user.role === 'parent' ? '👨‍👩‍👧 Ota-ona' : '🧒 Farzand'}</div>
          </div>
        </div>
        {coins !== undefined && (
          <div className="mt-3 inline-flex items-center gap-1 bg-yellow-400 text-yellow-900 text-sm font-extrabold px-3 py-1 rounded-full">
            🪙 {coins} coin
          </div>
        )}
        {familyCode && (
          <div className="mt-2 text-xs text-gray-400">
            Oila kodi: <span className="text-yellow-400 font-bold tracking-widest">{familyCode}</span>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => setPage(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl mb-1 text-sm font-semibold transition-all text-left ${
              page === item.id
                ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white'
                : 'text-gray-400 hover:bg-white/8 hover:text-white'
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            <span className="flex-1">{item.label}</span>
            {item.badge > 0 && (
              <span className="bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-0.5 rounded-full">
                {item.badge}
              </span>
            )}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-white/10">
        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/8 text-gray-400 hover:bg-white/15 hover:text-white transition-all text-sm font-semibold"
        >
          🚪 Chiqish
        </button>
      </div>
    </div>
  );
}
