const BASE_URL = 'http://localhost:8000/api';

async function request(path, options = {}) {
  try {
    const res = await fetch(`${BASE_URL}${path}`, {
      headers: { 'Content-Type': 'application/json', ...options.headers },
      ...options,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error(`API Error [${path}]:`, err.message);
    return null;
  }
}

export const api = {
  getStats:          () => request('/dashboard/stats'),
  getMoneyFlow:      () => request('/dashboard/money-flow'),
  getTransactions:   () => request('/transactions/recent'),
  getBudget:         () => request('/budgets/current'),
  getGoals:          () => request('/goals/'),
  addTransaction:    (data) => request('/transactions/', { method:'POST', body:JSON.stringify(data) }),
  deleteTransaction: (id)   => request(`/transactions/${id}`, { method:'DELETE' }),
  addGoal:           (data) => request('/goals/', { method:'POST', body:JSON.stringify(data) }),
};
