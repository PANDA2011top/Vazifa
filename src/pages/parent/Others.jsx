import { Card, CoinBadge, EmptyState } from '../../components/UI';

export function PendingPage({ submissions, onApprove }) {
  return (
    <>
      <div className="mb-7">
        <h1 className="text-2xl font-extrabold text-gray-900">Kutayotgan topshiriqlar ⏳</h1>
        <p className="text-gray-500 text-sm mt-1">{submissions.length} ta tasdiqlashni kutmoqda</p>
      </div>

      {submissions.length === 0 ? (
        <Card><EmptyState emoji="✅" text="Tasdiqlashni kutayotgan topshiriq yo'q" /></Card>
      ) : submissions.map(sub => (
        <div key={sub.id} className="bg-white rounded-2xl shadow-sm p-6 mb-4 border-l-4 border-amber-400">
          <div className="flex items-start gap-4">
            <span className="text-4xl">{sub.emoji}</span>
            <div className="flex-1">
              <div className="font-bold text-gray-900 text-base">{sub.taskName}</div>
              <div className="text-gray-500 text-sm mt-1">👤 {sub.childName} · {sub.date}</div>
              {sub.note && (
                <div className="mt-3 bg-indigo-50 rounded-xl p-3 text-sm text-gray-700">💬 "{sub.note}"</div>
              )}
              {sub.imageDesc && (
                <div className="mt-2 bg-green-50 border border-green-200 rounded-xl p-3 text-sm text-gray-700">📷 {sub.imageDesc}</div>
              )}
              <div className="mt-3"><CoinBadge amount={sub.coins} /></div>
            </div>
            <div className="flex flex-col gap-2">
              <button onClick={() => onApprove(sub, true)} className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-sm font-bold transition-all">✓ Tasdiqlash</button>
              <button onClick={() => onApprove(sub, false)} className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-xl text-sm font-bold transition-all">✗ Rad etish</button>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}

export function OrdersPage({ db, familyId, confirmPurchase }) {
  const familyChildren = db.users.filter(u => u.role === 'child' && u.familyId === familyId);
  const childIds = familyChildren.map(c => c.id);
  const purchases = db.purchases.filter(p => childIds.includes(p.childId));

  return (
    <>
      <div className="mb-7">
        <h1 className="text-2xl font-extrabold text-gray-900">Buyurtmalar 🛒</h1>
        <p className="text-gray-500 text-sm mt-1">Farzandlar buyurtma qilgan narsalar</p>
      </div>

      {purchases.length === 0 ? (
        <Card><EmptyState emoji="🛍️" text="Hali buyurtma yo'q" /></Card>
      ) : purchases.map(p => {
        const child = familyChildren.find(c => c.id === p.childId);
        return (
          <div key={p.id} className={`bg-white rounded-2xl shadow-sm p-5 mb-3 flex items-center gap-4 border-l-4 ${p.status === 'confirmed' ? 'border-emerald-400' : 'border-amber-400'}`}>
            <span className="text-4xl">{p.emoji}</span>
            <div className="flex-1">
              <div className="font-bold text-gray-900">{p.name}</div>
              <div className="text-gray-500 text-xs mt-1">👤 {child?.name} · 🪙 {p.price} coin · {p.date}</div>
              <div className={`text-xs font-bold mt-1.5 ${p.status === 'confirmed' ? 'text-emerald-600' : 'text-amber-600'}`}>
                {p.status === 'confirmed' ? '✅ Tasdiqlangan' : '⏳ Kutilmoqda'}
              </div>
            </div>
            {p.status === 'pending' && (
              <button onClick={() => confirmPurchase(p)} className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-sm font-bold transition-all">
                Tasdiqlash
              </button>
            )}
          </div>
        );
      })}
    </>
  );
}

export function ChildrenPage({ children, getChildCoins, db }) {
  return (
    <>
      <div className="mb-7"><h1 className="text-2xl font-extrabold text-gray-900">Farzandlar 👨‍👧‍👦</h1></div>
      {children.length === 0 ? (
        <Card><EmptyState emoji="👶" text="Hali farzand yo'q" /></Card>
      ) : children.map(child => {
        const coins = getChildCoins(child.id);
        const subs = db.submissions.filter(s => s.childId === child.id);
        const approved = subs.filter(s => s.status === 'approved').length;
        return (
          <Card key={child.id}>
            <div className="flex items-center gap-4 mb-5">
              <div className="w-16 h-16 rounded-full flex items-center justify-center font-black text-2xl" style={{ background: child.color + '22', color: child.color }}>{child.avatar}</div>
              <div className="flex-1">
                <div className="text-xl font-black text-gray-900">{child.name}</div>
                <div className="text-gray-400 text-sm">{child.email}</div>
              </div>
              <CoinBadge amount={coins} size="lg" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="text-xs text-gray-400 font-bold uppercase">Bajarilgan</div>
                <div className="text-2xl font-black text-gray-900 mt-1">{approved}</div>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="text-xs text-gray-400 font-bold uppercase">Jami topshiriq</div>
                <div className="text-2xl font-black text-gray-900 mt-1">{subs.length}</div>
              </div>
            </div>
          </Card>
        );
      })}
    </>
  );
}
