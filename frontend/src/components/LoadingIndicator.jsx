import React from 'react';

const LoadingIndicator = ({ text = 'Loading...' }) => {
  return (
    <div style={{ textAlign: 'center', padding: '2rem' }}>
      <span className="loader-spinner" style={{ width: '40px', height: '40px' }}></span>
      <p style={{ marginTop: '1rem', color: 'var(--text-light)' }}>{text}</p>
    </div>
  );
};

export default LoadingIndicator;
