import { StatCard, Card, EmptyState, CoinBadge } from '../../components/UI';

export default function ParentDashboard({ user, children, pending, getChildCoins, family, setPage }) {
  const totalCoins = children.reduce((sum, c) => sum + getChildCoins(c.id), 0);

  return (
    <>
      <div className="flex items-start justify-between mb-7">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Xush kelibsiz, {user.name}! 👋</h1>
          <p className="text-gray-500 text-sm mt-1">
            Oila kodi: <strong className="text-indigo-600 tracking-widest">{family?.code}</strong> — farzandlaringizga bering
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-7">
        <StatCard icon="👨‍👧‍👦" label="Farzandlar" value={children.length} />
        <StatCard icon="⏳" label="Kutayotgan" value={pending.length} />
        <StatCard icon="🪙" label="Umumiy coin" value={totalCoins} />
      </div>

      {pending.length > 0 && (
        <Card>
          <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">⏳ Tasdiqlashni kutayotganlar</h2>
          <div className="space-y-3">
            {pending.slice(0, 3).map(sub => (
              <div key={sub.id} className="flex items-center gap-4 bg-amber-50 rounded-xl p-4">
                <span className="text-3xl">{sub.emoji}</span>
                <div className="flex-1">
                  <div className="font-bold text-gray-900 text-sm">{sub.taskName}</div>
                  <div className="text-gray-500 text-xs mt-0.5">👤 {sub.childName}</div>
                </div>
                <CoinBadge amount={sub.coins} size="sm" />
              </div>
            ))}
          </div>
          {pending.length > 3 && (
            <button onClick={() => setPage('pending')} className="mt-3 text-indigo-600 text-sm font-bold hover:underline">
              Barchasini ko'rish ({pending.length}) →
            </button>
          )}
        </Card>
      )}

      <Card>
        <h2 className="font-bold text-gray-900 mb-4">👨‍👧‍👦 Farzandlar</h2>
        {children.length === 0 ? (
          <EmptyState emoji="👶" text={`Hali farzand yo'q. Oila kodini bering: ${family?.code}`} />
        ) : (
          <div className="space-y-3">
            {children.map(child => (
              <div key={child.id} className="flex items-center gap-4 bg-gray-50 rounded-xl p-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center font-extrabold text-lg"
                  style={{ background: child.color + '22', color: child.color }}>
                  {child.avatar}
                </div>
                <div className="flex-1">
                  <div className="font-bold text-gray-900">{child.name}</div>
                  <div className="text-gray-400 text-xs">{child.email}</div>
                </div>
                <CoinBadge amount={getChildCoins(child.id)} />
              </div>
            ))}
          </div>
        )}
      </Card>
    </>
  );
}
