import React from 'react';

const Header = ({ username = 'Adaline' }) => {
  return (
    <header className="main-header">
      <div className="welcome-section">
        <h1>Welcome back, {username}!</h1>
        <p>It's the best time to manage your finances</p>
      </div>

      <div className="header-actions">
        <button className="btn btn-outline">Manage widgets</button>
        <button className="btn btn-primary">+ Add new widget</button>
      </div>
    </header>
  );
};

export default Header;