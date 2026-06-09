import { useState } from 'react';
import { Card, CoinBadge, DifficultyBadge, EmptyState, TabBar, LoadingDots } from '../../components/UI';
import { STORE_ITEMS, TICKETS } from '../../data';
import { callAI } from '../../hooks/useAI';
import { uid } from '../../hooks/useStore';

// ---- Dashboard ----
export function ChildDashboard({ user, coins, submissions, purchases }) {
  const approved = submissions.filter(s => s.status === 'approved').length;
  const pending = submissions.filter(s => s.status === 'pending').length;
  return (
    <>
      <div className="mb-7">
        <h1 className="text-2xl font-extrabold text-gray-900">Salom, {user.name}! 🌟</h1>
        <p className="text-gray-500 text-sm mt-1">Topshiriqlarni bajaring va coin yig'ing!</p>
      </div>

      <div className="rounded-2xl p-7 text-white mb-7 flex items-center justify-between" style={{ background: 'linear-gradient(135deg,#667eea,#764ba2)' }}>
        <div>
          <div className="text-sm opacity-75">Mening coinlarim</div>
          <div className="text-5xl font-black mt-1">{coins} 🪙</div>
          <div className="text-xs opacity-60 mt-1">Topshiriq bajaring, coin yig'ing!</div>
        </div>
        <div className="text-8xl opacity-20">🏆</div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-7">
        <div className="bg-white rounded-2xl shadow-sm p-5 text-center"><div className="text-2xl mb-1">✅</div><div className="text-xs text-gray-400 font-bold uppercase">Bajarilgan</div><div className="text-3xl font-black mt-1">{approved}</div></div>
        <div className="bg-white rounded-2xl shadow-sm p-5 text-center"><div className="text-2xl mb-1">⏳</div><div className="text-xs text-gray-400 font-bold uppercase">Kutilmoqda</div><div className="text-3xl font-black mt-1">{pending}</div></div>
        <div className="bg-white rounded-2xl shadow-sm p-5 text-center"><div className="text-2xl mb-1">🛒</div><div className="text-xs text-gray-400 font-bold uppercase">Buyurtmalar</div><div className="text-3xl font-black mt-1">{purchases.length}</div></div>
      </div>

      {pending > 0 && (
        <div className="bg-white rounded-2xl p-5 border-l-4 border-amber-400 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="text-3xl">⏳</span>
            <div>
              <div className="font-bold text-gray-900">{pending} ta topshiriq tasdiqlashni kutmoqda</div>
              <div className="text-gray-500 text-sm">Ota-onangiz tasdiqlasa, coinlar qo'shiladi</div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// ---- Submit Modal ----
export function SubmitModal({ task, onClose, onSubmit }) {
  const [note, setNote] = useState('');
  const [imageDesc, setImageDesc] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiTip, setAiTip] = useState('');

  const getAI = async () => {
    setAiLoading(true);
    const res = await callAI(`Men "${task.name}" topshirig'ini bajaryapman. Menga bu topshiriqni yaxshi bajarishim uchun 3 ta amaliy maslahat ber. O'zbekcha, qisqa, bolalar uchun tushunarli.`);
    setAiTip(res); setAiLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-5" onClick={onClose}>
      <div className="bg-white rounded-2xl p-7 max-w-md w-full shadow-2xl" onClick={e => e.stopPropagation()}>
        <h2 className="text-xl font-black text-gray-900 mb-4">{task.emoji} {task.name}</h2>
        <div className="bg-indigo-50 rounded-xl p-3 mb-5 text-sm text-gray-700">
          Tasdiqlangandan so'ng <strong className="text-indigo-600">🪙 {task.coins} coin</strong> olasiz!
        </div>
        <div className="mb-4">
          <label className="block text-xs font-bold text-gray-500 mb-1.5">Izoh yozing (ixtiyoriy)</label>
          <textarea rows={3} className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-indigo-400 resize-none"
            placeholder="Topshiriqni qanday bajardingiz?" value={note} onChange={e => setNote(e.target.value)} />
        </div>
        <div className="mb-4">
          <label className="block text-xs font-bold text-gray-500 mb-1.5">Rasm tavsifi (ixtiyoriy)</label>
          <div
            className="border-2 border-dashed border-gray-200 rounded-xl p-5 text-center cursor-pointer hover:border-indigo-400 hover:bg-indigo-50 transition-all"
            onClick={() => { const d = window.prompt('Rasmingizni tasvirlab bering:'); if (d) setImageDesc(d); }}>
            {imageDesc ? <div className="text-indigo-600 font-semibold text-sm">📷 {imageDesc}</div> :
              <div><div className="text-2xl text-gray-300">📷</div><p className="text-gray-400 text-xs mt-1">Rasm yuklash uchun bosing</p></div>}
          </div>
        </div>
        {aiTip && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 mb-4 text-sm text-gray-700 leading-relaxed">
            {aiLoading ? <LoadingDots /> : aiTip}
          </div>
        )}
        <div className="flex gap-2">
          <button onClick={onClose} className="px-4 py-2.5 bg-gray-100 text-gray-600 rounded-xl text-sm font-bold">Bekor</button>
          <button onClick={getAI} className="px-4 py-2.5 bg-blue-100 text-blue-700 rounded-xl text-sm font-bold">🤖 Maslahat</button>
          <button onClick={() => onSubmit(task, note, imageDesc)} className="flex-1 py-2.5 text-white rounded-xl text-sm font-bold" style={{ background: 'linear-gradient(135deg,#667eea,#764ba2)' }}>
            Yuborish 📤
          </button>
        </div>
      </div>
    </div>
  );
}

// ---- Child Tasks ----
export function ChildTasks({ tasks, submissions, onSubmit }) {
  const [tab, setTab] = useState('available');
  const submittedIds = submissions.map(s => s.taskId);
  const available = tasks.filter(t => !submittedIds.includes(t.id));

  return (
    <>
      <div className="mb-7"><h1 className="text-2xl font-extrabold text-gray-900">Topshiriqlar 📋</h1></div>
      <TabBar
        tabs={[{ id: 'available', label: `Bajarilmagan (${available.length})` }, { id: 'done', label: `Bajarilgan (${submissions.length})` }]}
        active={tab} onChange={setTab}
      />
      {tab === 'available' && (
        available.length === 0 ? <Card><EmptyState emoji="🎉" text="Barcha topshiriqlar bajarildi!" /></Card> :
        <div className="space-y-3">
          {available.map(task => (
            <div key={task.id} className="bg-white rounded-2xl shadow-sm p-4 flex items-center gap-4 border border-transparent hover:border-indigo-200 transition-all">
              <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center text-2xl flex-shrink-0">{task.emoji}</div>
              <div className="flex-1">
                <div className="font-bold text-gray-900 text-sm">{task.name}</div>
                <div className="text-gray-500 text-xs mt-0.5">{task.desc}</div>
                <div className="text-amber-500 font-bold text-xs mt-1">🪙 +{task.coins} coin</div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <DifficultyBadge difficulty={task.difficulty} />
                <button onClick={() => onSubmit(task)} className="px-4 py-2 text-white rounded-lg text-xs font-bold" style={{ background: 'linear-gradient(135deg,#667eea,#764ba2)' }}>
                  Bajardim!
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      {tab === 'done' && (
        submissions.length === 0 ? <Card><EmptyState emoji="📭" text="Hali hech narsa bajarilmagan" /></Card> :
        <div className="space-y-3">
          {submissions.map(sub => (
            <div key={sub.id} className="bg-white rounded-2xl shadow-sm p-4 flex items-center gap-4">
              <span className="text-3xl">{sub.emoji}</span>
              <div className="flex-1">
                <div className="font-bold text-gray-900 text-sm">{sub.taskName}</div>
                <div className="text-amber-500 font-bold text-xs mt-1">🪙 {sub.coins} coin</div>
              </div>
              <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${sub.status === 'approved' ? 'bg-green-100 text-green-700' : sub.status === 'rejected' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>
                {sub.status === 'approved' ? '✅ Tasdiqlandi' : sub.status === 'rejected' ? '❌ Rad etildi' : '⏳ Kutilmoqda'}
              </span>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

// ---- Child Store ----
export function ChildStore({ coins, onBuy }) {
  const [filter, setFilter] = useState('all');
  const cats = ['all', 'electronics', 'toys', 'education', 'art', 'sports', 'entertainment', 'food'];
  const catLabels = { all: 'Barchasi', electronics: 'Elektronika', toys: "O'yinchoqlar", education: "Ta'lim", art: "San'at", sports: 'Sport', entertainment: "Ko'ngil ochar", food: 'Taom' };
  const filtered = filter === 'all' ? STORE_ITEMS : STORE_ITEMS.filter(i => i.category === filter);

  return (
    <>
      <div className="flex items-center justify-between mb-7">
        <div><h1 className="text-2xl font-extrabold text-gray-900">Do'kon 🛒</h1><p className="text-gray-500 text-sm mt-1">Coinlaringizni sarflang!</p></div>
        <CoinBadge amount={coins} size="lg" />
      </div>
      <div className="flex gap-2 flex-wrap mb-5">
        {cats.map(c => (
          <button key={c} onClick={() => setFilter(c)} className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${filter === c ? 'bg-indigo-500 text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>
            {catLabels[c]}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-4">
        {filtered.map(item => (
          <div key={item.id} className="bg-white rounded-2xl shadow-sm p-5 text-center hover:shadow-md border-2 border-transparent hover:border-indigo-200 transition-all">
            <div className="text-4xl mb-3">{item.emoji}</div>
            <div className="font-bold text-gray-900 text-sm">{item.name}</div>
            <div className="text-amber-500 font-extrabold my-2">🪙 {item.price}</div>
            <button disabled={coins < item.price} onClick={() => onBuy(item)}
              className={`w-full py-2 rounded-xl text-xs font-bold transition-all ${coins >= item.price ? 'bg-yellow-400 hover:bg-yellow-500 text-yellow-900' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}>
              {coins < item.price ? "Yetarli emas" : "Buyurtma qilish"}
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

// ---- Tickets ----
export function ChildTickets({ coins, onBuy }) {
  return (
    <>
      <div className="flex items-center justify-between mb-7">
        <div><h1 className="text-2xl font-extrabold text-gray-900">Biletlar 🎟️</h1><p className="text-gray-500 text-sm mt-1">Qiziqarli joylarga boring!</p></div>
        <CoinBadge amount={coins} size="lg" />
      </div>
      <div className="space-y-4">
        {TICKETS.map(ticket => (
          <div key={ticket.id} className="rounded-2xl p-6 text-white flex items-center gap-5" style={{ background: 'linear-gradient(135deg,#1a1a2e,#2d2d44)' }}>
            <span className="text-5xl">{ticket.emoji}</span>
            <div className="flex-1">
              <div className="font-extrabold text-lg">{ticket.name}</div>
              <div className="text-gray-400 text-sm mt-1">{ticket.desc}</div>
            </div>
            <div className="flex flex-col items-end gap-3">
              <div className="text-yellow-400 font-black text-xl">🪙 {ticket.price}</div>
              <button disabled={coins < ticket.price} onClick={() => onBuy(ticket)}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold ${coins >= ticket.price ? 'bg-yellow-400 text-yellow-900 hover:bg-yellow-500' : 'bg-gray-700 text-gray-500 cursor-not-allowed'}`}>
                {coins < ticket.price ? "Coin yetarli emas" : "Olish"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

// ---- My Items ----
export function MyItems({ purchases }) {
  return (
    <>
      <div className="mb-7"><h1 className="text-2xl font-extrabold text-gray-900">Buyumlarim 📦</h1></div>
      {purchases.length === 0 ? (
        <Card><EmptyState emoji="📭" text="Hali hech narsa yo'q. Do'konga boring!" /></Card>
      ) : (
        <div className="space-y-3">
          {purchases.map(p => (
            <div key={p.id} className={`bg-white rounded-2xl shadow-sm p-5 flex items-center gap-4 border-l-4 ${p.status === 'confirmed' ? 'border-emerald-400' : 'border-amber-400'}`}>
              <span className="text-4xl">{p.emoji}</span>
              <div className="flex-1">
                <div className="font-bold text-gray-900">{p.name}</div>
                <div className="text-gray-400 text-xs mt-1">🪙 {p.price} coin · {p.date}</div>
                <div className={`text-xs font-bold mt-1.5 ${p.status === 'confirmed' ? 'text-emerald-600' : 'text-amber-600'}`}>
                  {p.status === 'confirmed' ? '✅ Ota-ona tasdiqladi!' : '⏳ Ota-onangiz tasdiqlashini kutmoqda'}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
