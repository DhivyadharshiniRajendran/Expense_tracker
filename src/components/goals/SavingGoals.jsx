import React from 'react';

const SavingGoals = () => {
  const goals = [
    { name: 'MacBook Pro', target: 1650, current: 412, progress: 25 },
    { name: 'New car', target: 60000, current: 25200, progress: 42 },
    { name: 'New house', target: 320000, current: 9600, progress: 3 },
  ];

  return (
    <div className="saving-goals-container">
      <h3>Saving Goals</h3>
      <div className="goals-list">
        {goals.map((goal, i) => (
          <div key={i} className="goal-item">
            <div className="goal-header">
              <span>{goal.name}</span>
              <span>${goal.current.toLocaleString()} / ${goal.target.toLocaleString()}</span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${goal.progress}%` }}
              ></div>
            </div>
            <div className="progress-label">{goal.progress}%</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SavingGoals;