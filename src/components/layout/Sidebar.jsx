import React from 'react';
import { NavLink } from 'react-router-dom'; // if using react-router

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="logo">FinSet</div>

      <nav className="sidebar-nav">
        <ul>
          <li>
            <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>
              Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink to="/transactions">Transactions</NavLink>
          </li>
          <li>
            <NavLink to="/wallet">Wallet</NavLink>
          </li>
          <li>
            <NavLink to="/goals">Goals</NavLink>
          </li>
          <li>
            <NavLink to="/budget">Budget</NavLink>
          </li>
          <li>
            <NavLink to="/analytics">Analytics</NavLink>
          </li>
          <li>
            <NavLink to="/settings">Settings</NavLink>
          </li>
        </ul>
      </nav>

      <div className="sidebar-footer">
        <button className="logout-btn">Log out</button>
      </div>
    </aside>
  );
};

export default Sidebar;