import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';   // ← this now works

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const options = {
  responsive: true,
  plugins: {
    legend: { position: 'top' },
    title: { display: true, text: 'Money Flow' },
  },
};

const data = {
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

export default function MoneyFlowChart() {
  return <Bar options={options} data={data} />;
}