// Requires chart.js + react-chartjs-2
import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const BudgetChart = () => {
  const data = {
    labels: ['Food & Groceries', 'Cafe & Restaurants', 'Entertainment', 'Health & Beauty', 'Traveling', 'Investments'],
    datasets: [{
      data: [2850, 740, 500, 480, 710, 670],
      backgroundColor: [
        '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40'
      ],
      hoverOffset: 20,
    }],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'right' },
    },
  };

  return (
    <div className="chart-container">
      <h3>Budget Breakdown</h3>
      <div className="doughnut-wrapper">
        <Doughnut data={data} options={options} />
      </div>
      <div className="budget-total">Total spent this month: $5,950</div>
    </div>
  );
};

export default BudgetChart;