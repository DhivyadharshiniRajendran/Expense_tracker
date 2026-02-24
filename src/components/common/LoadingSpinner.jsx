import React from 'react';

const LoadingSpinner = ({ size = 'medium', color = 'primary' }) => {
  const sizeClass = size === 'small' ? 'spinner-small' : 'spinner-medium';

  return (
    <div className={`loading-spinner ${sizeClass} ${color}`}>
      <div className="spinner"></div>
    </div>
  );
};

export default LoadingSpinner;