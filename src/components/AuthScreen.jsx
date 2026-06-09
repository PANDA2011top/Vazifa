import { useState, useEffect } from 'react';

export default function AuthScreen({ db, update, setCurrentUser, notify }) {
  const [mode, setMode] = useState('login');
  const [role, setRole] = useState('parent');
  const [form, setForm] = useState({ name: '', email: '', password: '', familyCode: '' });
  const [generatedCode, setGeneratedCode] = useState('');

  const genCode = () => {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    setGeneratedCode(code);
    return code;
  };

  useEffect(() => {
    if (mode === 'register' && role === 'parent') genCode();
  }, [mode, role]);

  const f = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleLogin = () => {
    const user = db.users.find(u => u.email === form.email && u.password === form.password);
    if (!user) return notify('Email yoki parol noto\'g\'ri!', '❌');
    setCurrentUser(user);
    notify(`Xush kelibsiz, ${user.name}!`, '👋');
  };

  const handleRegister = () => {
    if (!form.name || !form.email || !form.password) return notify('Barcha maydonlarni to\'ldiring', '⚠️');
    if (db.users.find(u => u.email === form.email)) return notify('Bu email band!', '❌');

    if (role === 'child') {
      const family = db.families.find(f => f.code === form.familyCode.toUpperCase());
      if (!family) return notify('Noto\'g\'ri oila kodi!', '❌');
      const newUser = {
        id: `u_${Date.now()}`, name: form.name, email: form.email,
        password: form.password, role: 'child', familyId: family.id,
        avatar: form.name[0].toUpperCase(), color: '#667eea',
      };
      update('users', [...db.users, newUser]);
      setCurrentUser(newUser);
      notify(`Xush kelibsiz, ${form.name}! 🎉`, '🎉');
    } else {
      const code = generatedCode || genCode();
      const familyId = `f_${Date.now()}`;
      update('families', [...db.families, { id: familyId, code, parentName: form.name }]);
      const newUser = {
        id: `u_${Date.now()}`, name: form.name, email: form.email,
        password: form.password, role: 'parent', familyId,
        avatar: form.name[0].toUpperCase(), color: '#764ba2',
      };
      update('users', [...db.users, newUser]);
      setCurrentUser(newUser);
      notify(`Oila yaratildi! Kod: ${code}`, '🎉');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-5" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <div className="bg-white rounded-3xl p-10 w-full max-w-md shadow-2xl">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="text-5xl">🪙</div>
          <h1 className="text-3xl font-black text-gray-900 mt-2">KoinBola</h1>
          <p className="text-gray-500 text-sm mt-1">Bolalarni rag'batlantirishning eng yaxshi usuli</p>
        </div>

        {mode === 'login' ? (
          <>
            <div className="mb-4">
              <label className="block text-sm font-bold text-gray-600 mb-1.5">Email</label>
              <input className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-indigo-400 bg-gray-50 focus:bg-white transition-all"
                placeholder="email@example.com" value={form.email} onChange={e => f('email', e.target.value)} />
            </div>
            <div className="mb-6">
              <label className="block text-sm font-bold text-gray-600 mb-1.5">Parol</label>
              <input type="password" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-indigo-400 bg-gray-50 focus:bg-white transition-all"
                placeholder="••••••••" value={form.password} onChange={e => f('password', e.target.value)} />
            </div>
            <button onClick={handleLogin} className="w-full py-3.5 rounded-xl font-bold text-white text-sm" style={{ background: 'linear-gradient(135deg, #667eea, #764ba2)' }}>
              Kirish
            </button>
            <p className="text-center mt-5 text-sm text-gray-500">
              Akkauntingiz yo'qmi?{' '}
              <span className="text-indigo-600 font-bold cursor-pointer" onClick={() => { setMode('register'); setForm({ name: '', email: '', password: '', familyCode: '' }); }}>
                Ro'yxatdan o'ting
              </span>
            </p>
          </>
        ) : (
          <>
            {/* Role selector */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {[{ id: 'parent', icon: '👨‍👩‍👧', name: 'Ota-ona', desc: 'Oila boshqaruvchisi' },
                { id: 'child', icon: '🧒', name: 'Farzand', desc: 'Topshiriq bajarguvchi' }].map(r => (
                <div key={r.id}
                  onClick={() => setRole(r.id)}
                  className={`p-4 rounded-2xl border-2 cursor-pointer text-center transition-all ${role === r.id ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 hover:border-indigo-300'}`}>
                  <div className="text-3xl mb-2">{r.icon}</div>
                  <div className="font-bold text-sm text-gray-900">{r.name}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{r.desc}</div>
                </div>
              ))}
            </div>

            {role === 'parent' && generatedCode && (
              <div className="border-2 border-dashed border-indigo-400 rounded-xl p-4 text-center mb-5 bg-indigo-50">
                <div className="text-3xl font-black text-indigo-600 tracking-widest">{generatedCode}</div>
                <p className="text-xs text-gray-500 mt-1">Bu kodni farzandlaringizga bering</p>
              </div>
            )}

            {[
              { key: 'name', label: 'Ism', placeholder: 'To\'liq ismingiz' },
              { key: 'email', label: 'Email', placeholder: 'email@example.com', type: 'email' },
              { key: 'password', label: 'Parol', placeholder: '••••••••', type: 'password' },
              ...(role === 'child' ? [{ key: 'familyCode', label: 'Oila kodi', placeholder: 'Masalan: ABC123' }] : []),
            ].map(field => (
              <div key={field.key} className="mb-4">
                <label className="block text-sm font-bold text-gray-600 mb-1.5">{field.label}</label>
                <input
                  type={field.type || 'text'}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-indigo-400 bg-gray-50 focus:bg-white transition-all"
                  placeholder={field.placeholder}
                  value={form[field.key]}
                  onChange={e => f(field.key, e.target.value)}
                />
              </div>
            ))}

            <button onClick={handleRegister} className="w-full py-3.5 rounded-xl font-bold text-white text-sm mt-2" style={{ background: 'linear-gradient(135deg, #667eea, #764ba2)' }}>
              Ro'yxatdan o'tish
            </button>
            <p className="text-center mt-5 text-sm text-gray-500">
              Akkauntingiz bormi?{' '}
              <span className="text-indigo-600 font-bold cursor-pointer" onClick={() => { setMode('login'); setForm({ name: '', email: '', password: '', familyCode: '' }); }}>
                Kiring
              </span>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
