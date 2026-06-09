import { useState } from 'react';

let counter = 1000;
export const uid = () => `id_${++counter}_${Date.now()}`;

const initialState = {
  users: [],
  families: [],
  submissions: [],
  purchases: [],
  customTasks: [],
};

export function useStore() {
  const [db, setDb] = useState(initialState);

  const update = (key, val) => setDb(prev => ({ ...prev, [key]: val }));

  const getChildCoins = (userId) => {
    const earned = db.submissions
      .filter(s => s.childId === userId && s.status === 'approved')
      .reduce((sum, s) => sum + s.coins, 0);
    const spent = db.purchases
      .filter(p => p.childId === userId)
      .reduce((sum, p) => sum + p.price, 0);
    return Math.max(0, earned - spent);
  };

  const getFamilyChildren = (familyId) =>
    db.users.filter(u => u.role === 'child' && u.familyId === familyId);

  const getPendingSubmissions = (familyId) =>
    db.submissions.filter(s => s.familyId === familyId && s.status === 'pending');

  return { db, update, getChildCoins, getFamilyChildren, getPendingSubmissions };
}
