import { useState } from 'react';
import { useStore, uid } from './hooks/useStore';
import { DEFAULT_TASKS } from './data';
import AuthScreen from './components/AuthScreen';
import Sidebar from './components/Sidebar';
import { Notification } from './components/UI';

import ParentDashboard from './pages/parent/Dashboard';
import TasksPage from './pages/parent/Tasks';
import { PendingPage, OrdersPage, ChildrenPage } from './pages/parent/Others';

import {
  ChildDashboard, ChildTasks, ChildStore, ChildTickets, MyItems, SubmitModal
} from './pages/child/ChildPages';

export default function App() {
  const { db, update, getChildCoins, getFamilyChildren, getPendingSubmissions } = useStore();
  const [currentUser, setCurrentUser] = useState(null);
  const [notification, setNotification] = useState(null);
  const [page, setPage] = useState('dashboard');
  const [submitModal, setSubmitModal] = useState(null);

  const notify = (msg, emoji = '✅') => {
    setNotification({ msg, emoji });
    setTimeout(() => setNotification(null), 3000);
  };

  const getAllTasks = () => [...DEFAULT_TASKS, ...db.customTasks];
  const handleLogout = () => { setCurrentUser(null); setPage('dashboard'); };

  if (!currentUser) {
    return <AuthScreen db={db} update={update} setCurrentUser={setCurrentUser} notify={notify} />;
  }

  if (currentUser.role === 'parent') {
    const children = getFamilyChildren(currentUser.familyId);
    const pending = getPendingSubmissions(currentUser.familyId);
    const family = db.families.find(f => f.id === currentUser.familyId);

    const approveSubmission = (sub, approved) => {
      update('submissions', db.submissions.map(s => s.id === sub.id ? { ...s, status: approved ? 'approved' : 'rejected' } : s));
      notify(approved ? `${sub.childName} ga ${sub.coins} coin berildi!` : 'Topshiriq rad etildi', approved ? '🪙' : '❌');
    };
    const confirmPurchase = (p) => {
      update('purchases', db.purchases.map(x => x.id === p.id ? { ...x, status: 'confirmed' } : x));
      notify('Buyurtma tasdiqlandi!', '✅');
    };

    const navItems = [
      { id: 'dashboard', icon: '🏠', label: 'Bosh sahifa' },
      { id: 'children', icon: '👨‍👧‍👦', label: 'Farzandlar' },
      { id: 'tasks', icon: '📋', label: 'Topshiriqlar' },
      { id: 'pending', icon: '⏳', label: 'Kutayotganlar', badge: pending.length },
      { id: 'orders', icon: '🛒', label: 'Buyurtmalar' },
    ];

    return (
      <div className="flex min-h-screen">
        <Sidebar user={currentUser} navItems={navItems} page={page} setPage={setPage} onLogout={handleLogout} familyCode={family?.code} />
        <div className="ml-64 flex-1 p-7">
          {page === 'dashboard' && <ParentDashboard user={currentUser} children={children} pending={pending} getChildCoins={getChildCoins} family={family} setPage={setPage} />}
          {page === 'children' && <ChildrenPage children={children} getChildCoins={getChildCoins} db={db} />}
          {page === 'tasks' && <TasksPage db={db} update={update} notify={notify} getAllTasks={getAllTasks} />}
          {page === 'pending' && <PendingPage submissions={pending} onApprove={approveSubmission} />}
          {page === 'orders' && <OrdersPage db={db} familyId={currentUser.familyId} confirmPurchase={confirmPurchase} />}
        </div>
        {notification && <Notification msg={notification.msg} emoji={notification.emoji} />}
      </div>
    );
  }

  const coins = getChildCoins(currentUser.id);
  const mySubmissions = db.submissions.filter(s => s.childId === currentUser.id);
  const myPurchases = db.purchases.filter(p => p.childId === currentUser.id);

  const submitTask = (task, note, imageDesc) => {
    update('submissions', [...db.submissions, {
      id: uid(), taskId: task.id, taskName: task.name, childId: currentUser.id,
      childName: currentUser.name, familyId: currentUser.familyId, coins: task.coins,
      status: 'pending', emoji: task.emoji, note, imageDesc,
      date: new Date().toLocaleDateString('uz-UZ'),
    }]);
    setSubmitModal(null);
    notify(`"${task.name}" yuborildi! +${task.coins} coin kutilmoqda`, '📤');
  };

  const buyItem = (item) => {
    if (coins < item.price) return notify("Yetarli coin yo'q!", '❌');
    update('purchases', [...db.purchases, {
      id: uid(), ...item, childId: currentUser.id,
      familyId: currentUser.familyId, status: 'pending',
      date: new Date().toLocaleDateString('uz-UZ'),
    }]);
    notify(`${item.name} buyurtma qilindi!`, '🛒');
  };

  const navItems = [
    { id: 'dashboard', icon: '🏠', label: 'Bosh sahifa' },
    { id: 'tasks', icon: '📋', label: 'Topshiriqlar' },
    { id: 'store', icon: '🛒', label: "Do'kon" },
    { id: 'tickets', icon: '🎟️', label: 'Biletlar' },
    { id: 'myitems', icon: '📦', label: 'Buyumlarim' },
  ];

  return (
    <div className="flex min-h-screen">
      <Sidebar user={currentUser} navItems={navItems} page={page} setPage={setPage} onLogout={handleLogout} coins={coins} />
      <div className="ml-64 flex-1 p-7">
        {page === 'dashboard' && <ChildDashboard user={currentUser} coins={coins} submissions={mySubmissions} purchases={myPurchases} />}
        {page === 'tasks' && <ChildTasks tasks={getAllTasks()} submissions={mySubmissions} onSubmit={setSubmitModal} />}
        {page === 'store' && <ChildStore coins={coins} onBuy={buyItem} />}
        {page === 'tickets' && <ChildTickets coins={coins} onBuy={buyItem} />}
        {page === 'myitems' && <MyItems purchases={myPurchases} />}
      </div>
      {submitModal && <SubmitModal task={submitModal} onClose={() => setSubmitModal(null)} onSubmit={submitTask} />}
      {notification && <Notification msg={notification.msg} emoji={notification.emoji} />}
    </div>
  );
}
