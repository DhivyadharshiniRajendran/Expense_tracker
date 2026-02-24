import React from 'react';
import Card from '../common/Card';

const StatsCards = () => {
  const stats = [
    { title: 'Total balance', value: '$15,700.00', change: '+12.3%' },
    { title: 'Income', value: '$8,500.00', change: '+6.3%' },
    { title: 'Expense', value: '$6,222.00', change: '-2.4%' },
    { title: 'Total savings', value: '$32,913.00', change: '+12.3%' },
  ];

  return (
    <div className="stats-grid">
      {stats.map((stat, index) => (
        <Card key={index} className="stat-card">
          <h4>{stat.title}</h4>
          <div className="stat-value">{stat.value}</div>
          <div className={`stat-change ${stat.change.startsWith('+') ? 'positive' : 'negative'}`}>
            {stat.change} vs last month
          </div>
        </Card>
      ))}
    </div>
  );
};

export default StatsCards;