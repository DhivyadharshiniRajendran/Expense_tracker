import React from 'react';

const TransactionsTable = () => {
  const transactions = [
    { date: '25 Jul 12:30', amount: '-$10.00', name: 'YouTube', method: 'VISA *3234', category: 'Subscription' },
    { date: '26 Jul 15:00', amount: '-$150.00', name: 'Reserved', method: 'Mastercard *2154', category: 'Shopping' },
    { date: '27 Jul 09:00', amount: '-$80.00', name: 'Yaposika', method: 'Mastercard *2154', category: 'Cafe & Restaurants' },
  ];

  return (
    <div className="transactions-table-container">
      <h3>Recent Transactions</h3>
      <table className="transactions-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Amount</th>
            <th>Payment Name</th>
            <th>Method</th>
            <th>Category</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx, i) => (
            <tr key={i}>
              <td>{tx.date}</td>
              <td className="amount negative">{tx.amount}</td>
              <td>{tx.name}</td>
              <td>{tx.method}</td>
              <td>{tx.category}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionsTable;