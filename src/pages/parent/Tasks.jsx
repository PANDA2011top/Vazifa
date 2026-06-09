import { useState } from 'react';
import { Card, DifficultyBadge, LoadingDots } from '../../components/UI';
import { TASK_EMOJIS } from '../../data';
import { callAI } from '../../hooks/useAI';
import { uid } from '../../hooks/useStore';

export default function TasksPage({ db, update, notify, getAllTasks }) {
  const [showAdd, setShowAdd] = useState(false);
  const [task, setTask] = useState({ name: '', desc: '', coins: 15, difficulty: 'easy', emoji: '⭐', category: 'cleaning' });
  const [aiLoading, setAiLoading] = useState(false);
  const [aiText, setAiText] = useState('');

  const t = (k, v) => setTask(p => ({ ...p, [k]: v }));

  const addTask = () => {
    if (!task.name) return notify("Topshiriq nomini kiriting", "⚠️");
    update('customTasks', [...db.customTasks, { ...task, id: uid(), custom: true }]);
    setTask({ name: '', desc: '', coins: 15, difficulty: 'easy', emoji: '⭐', category: 'cleaning' });
    setShowAdd(false);
    notify("Yangi topshiriq qo'shildi!", "✅");
  };

  const getAI = async () => {
    setAiLoading(true); setAiText('');
    const res = await callAI("Men ota-onalik platformasi uchun bolalar uchun uy vazifalari tuzayapman. Menga 5 ta original va qiziqarli uy vazifasi taklif qil. Har biri: nom, qiyinlik (oson/o'rta/qiyin), necha coin. O'zbekcha, qisqa.");
    setAiText(res); setAiLoading(false);
  };

  const allTasks = getAllTasks();

  return (
    <>
      <div className="flex items-start justify-between mb-7">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Topshiriqlar 📋</h1>
          <p className="text-gray-500 text-sm mt-1">Farzandlar uchun vazifalar</p>
        </div>
        <div className="flex gap-2">
          <button onClick={getAI} className="px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-sm font-bold transition-all">🤖 AI yordam</button>
          <button onClick={() => setShowAdd(!showAdd)} className="px-4 py-2.5 text-white rounded-xl text-sm font-bold" style={{ background: 'linear-gradient(135deg,#667eea,#764ba2)' }}>+ Yangi vazifa</button>
        </div>
      </div>

      {(aiLoading || aiText) && (
        <Card>
          <h2 className="font-bold text-gray-900 mb-3">🤖 AI taklif qilgan topshiriqlar</h2>
          {aiLoading ? <div className="flex items-center gap-3"><LoadingDots /><span className="text-gray-400 text-sm">AI fikrlamoqda...</span></div> :
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{aiText}</div>}
        </Card>
      )}

      {showAdd && (
        <Card>
          <h2 className="font-bold text-gray-900 mb-4">➕ Yangi topshiriq qo'shish</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1.5">Topshiriq nomi</label>
              <input className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-indigo-400"
                placeholder="Masalan: Uy supurish" value={task.name} onChange={e => t('name', e.target.value)} />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1.5">Qiyinlik</label>
              <select className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-indigo-400"
                value={task.difficulty} onChange={e => t('difficulty', e.target.value)}>
                <option value="easy">Oson (5–15 coin)</option>
                <option value="medium">O'rta (15–30 coin)</option>
                <option value="hard">Qiyin (30–100 coin)</option>
              </select>
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-bold text-gray-500 mb-1.5">Tavsif</label>
              <input className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-indigo-400"
                placeholder="Vazifa haqida qisqacha" value={task.desc} onChange={e => t('desc', e.target.value)} />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1.5">Coin miqdori: {task.coins} 🪙</label>
              <input type="range" min="5" max="100" step="5" value={task.coins} onChange={e => t('coins', +e.target.value)} className="w-full" />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1.5">Emoji</label>
              <div className="flex flex-wrap gap-1.5">
                {TASK_EMOJIS.map(em => (
                  <div key={em} onClick={() => t('emoji', em)}
                    className={`cursor-pointer text-xl p-1.5 rounded-lg border-2 transition-all ${task.emoji === em ? 'border-indigo-500 bg-indigo-50' : 'border-transparent hover:border-gray-200'}`}>
                    {em}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="flex gap-2 mt-5">
            <button onClick={() => setShowAdd(false)} className="px-4 py-2.5 bg-gray-100 text-gray-600 rounded-xl text-sm font-bold">Bekor</button>
            <button onClick={addTask} className="px-6 py-2.5 text-white rounded-xl text-sm font-bold" style={{ background: 'linear-gradient(135deg,#667eea,#764ba2)' }}>Qo'shish</button>
          </div>
        </Card>
      )}

      <Card>
        <h2 className="font-bold text-gray-900 mb-4">📋 Barcha topshiriqlar ({allTasks.length})</h2>
        <div className="space-y-3">
          {allTasks.map(task => (
            <div key={task.id} className="flex items-center gap-4 bg-gray-50 hover:bg-indigo-50 rounded-xl p-4 border border-transparent hover:border-indigo-200 transition-all">
              <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center text-2xl flex-shrink-0">{task.emoji}</div>
              <div className="flex-1">
                <div className="font-bold text-gray-900 text-sm flex items-center gap-2">
                  {task.name}
                  {task.custom && <span className="text-xs bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full">Mening</span>}
                </div>
                <div className="text-gray-500 text-xs mt-0.5">{task.desc}</div>
                <div className="text-amber-500 font-bold text-xs mt-1">🪙 {task.coins} coin</div>
              </div>
              <DifficultyBadge difficulty={task.difficulty} />
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}
