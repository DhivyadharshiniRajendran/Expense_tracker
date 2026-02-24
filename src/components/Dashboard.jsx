// src/components/Dashboard.jsx
import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  // Money Flow Bar Chart Data
  const moneyFlowData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [
      {
        label: 'Income',
        data: [12000, 11000, 13000, 10000, 14000, 9000, 15000],
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
      },
      {
        label: 'Expense',
        data: [8000, 9000, 7000, 10000, 6000, 11000, 5000],
        backgroundColor: 'rgba(255, 99, 132, 0.6)',
      },
    ],
  };

  const moneyFlowOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Money Flow' },
    },
    scales: {
      y: { beginAtZero: true },
    },
  };

  // Budget Doughnut Chart Data
  const budgetData = {
    labels: ['Cafe & Restaurants', 'Entertainment', 'Food & Groceries', 'Health & Beauty', 'Traveling'],
    datasets: [
      {
        data: [740, 500, 4000, 500, 710],
        backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF'],
      },
    ],
  };

  const budgetOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'right' },
      title: { display: true, text: 'Budget' },
    },
  };

  const recentTransactions = [
    { date: '25 Jul 12:30', amount: '-$10', name: 'YouTube', method: 'VISA *3234', category: 'Subscription' },
    { date: '26 Jul 15:00', amount: '-$150', name: 'Reserved', method: 'Mastercard *2154', category: 'Shopping' },
    { date: '27 Jul 09:00', amount: '-$80', name: 'Yaposika', method: 'Mastercard *2154', category: 'Cafe & Restaurants' },
  ];

  const savingGoals = [
    { name: 'MacBook Pro', progress: 25, total: '$1,650' },
    { name: 'New car', progress: 42, total: '$60,000' },
    { name: 'New house', progress: 3, total: '$300,000' },
  ];

  return (
    <div className="app-container" style={{ display: 'flex', minHeight: '100vh', background: '#f0f0ff' }}>
      {/* Sidebar */}
      <div style={{
        width: '220px',
        background: '#6a5acd',
        color: 'white',
        padding: '20px',
      }}>
        <div style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '40px' }}>FinSet</div>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li style={{ margin: '15px 0', fontWeight: 'bold', color: '#fff' }}>Dashboard</li>
          <li style={{ margin: '15px 0' }}>Transactions</li>
          <li style={{ margin: '15px 0' }}>Wallet</li>
          <li style={{ margin: '15px 0' }}>Goals</li>
          <li style={{ margin: '15px 0' }}>Budget</li>
          <li style={{ margin: '15px 0' }}>Analytics</li>
          <li style={{ margin: '15px 0' }}>Settings</li>
          <li style={{ margin: '15px 0' }}>Help</li>
          <li style={{ margin: '40px 0 0 0' }}>Log out</li>
        </ul>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: '30px' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '2rem' }}>Welcome back, Adaline!</h1>
            <p style={{ color: '#666', margin: '8px 0 0 0' }}>It is the best time to manage your finances</p>
          </div>
          <div>
            <button style={{ marginRight: '10px', padding: '10px 16px', borderRadius: '6px', border: '1px solid #ccc' }}>
              Manage widgets
            </button>
            <button style={{ padding: '10px 16px', background: '#6a5acd', color: 'white', border: 'none', borderRadius: '6px' }}>
              + Add new widget
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '40px' }}>
          {[
            { title: 'Total balance', value: '$15,700.00', change: '+12.3% vs last month' },
            { title: 'Income', value: '$8,500.00', change: '+6.3% vs last month' },
            { title: 'Expense', value: '$6,222.00', change: '+2.4% vs last month' },
            { title: 'Total savings', value: '$32,913.00', change: '+12.3% vs last month' },
          ].map((stat, i) => (
            <div key={i} style={{
              background: 'white',
              padding: '20px',
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
              textAlign: 'center'
            }}>
              <h4 style={{ margin: '0 0 8px 0', color: '#555' }}>{stat.title}</h4>
              <div style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>{stat.value}</div>
              <div style={{ fontSize: '0.9rem', marginTop: '8px', color: stat.change.startsWith('+') ? 'green' : 'red' }}>
                {stat.change}
              </div>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', marginBottom: '40px' }}>
          {/* Money Flow */}
          <div style={{ background: 'white', borderRadius: '12px', padding: '20px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', height: '420px' }}>
            <Bar data={moneyFlowData} options={moneyFlowOptions} />
          </div>

          {/* Budget */}
          <div style={{ background: 'white', borderRadius: '12px', padding: '20px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', height: '420px' }}>
            <Doughnut data={budgetData} options={budgetOptions} />
            <p style={{ textAlign: 'center', marginTop: '16px', fontWeight: 'bold' }}>Total for month: $5,950.00</p>
          </div>
        </div>

        {/* Bottom Section */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
          {/* Recent Transactions */}
          <div style={{ background: 'white', borderRadius: '12px', padding: '20px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
            <h3 style={{ marginTop: 0 }}>Recent transactions</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #eee' }}>
                  <th style={{ textAlign: 'left', padding: '12px 8px' }}>DATE</th>
                  <th style={{ textAlign: 'left', padding: '12px 8px' }}>AMOUNT</th>
                  <th style={{ textAlign: 'left', padding: '12px 8px' }}>PAYMENT NAME</th>
                  <th style={{ textAlign: 'left', padding: '12px 8px' }}>METHOD</th>
                  <th style={{ textAlign: 'left', padding: '12px 8px' }}>CATEGORY</th>
                </tr>
              </thead>
              <tbody>
                {recentTransactions.map((tx, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '12px 8px' }}>{tx.date}</td>
                    <td style={{ padding: '12px 8px', color: 'red' }}>{tx.amount}</td>
                    <td style={{ padding: '12px 8px' }}>{tx.name}</td>
                    <td style={{ padding: '12px 8px' }}>{tx.method}</td>
                    <td style={{ padding: '12px 8px' }}>{tx.category}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Saving Goals */}
          <div style={{ background: 'white', borderRadius: '12px', padding: '20px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
            <h3 style={{ marginTop: 0 }}>Saving goals</h3>
            {savingGoals.map((goal, i) => (
              <div key={i} style={{ margin: '20px 0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span>{goal.name}</span>
                  <span>{goal.total}</span>
                </div>
                <div style={{
                  height: '12px',
                  background: '#eee',
                  borderRadius: '6px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    height: '100%',
                    width: `${goal.progress}%`,
                    background: '#6a5acd',
                    borderRadius: '6px'
                  }}></div>
                </div>
                <div style={{ textAlign: 'right', fontSize: '0.9rem', marginTop: '4px' }}>
                  {goal.progress}%
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;