import React from 'react';

const ErrorMessage = ({ message }) => {
  if (!message) return null;
  
  return (
    <div style={{ 
      backgroundColor: '#ffeaa7', 
      color: '#d63031', 
      padding: '1rem', 
      borderRadius: '8px', 
      margin: '2rem 0', 
      textAlign: 'center' 
    }}>
      <strong>Error: </strong> {message}
    </div>
  );
};

export default ErrorMessage;
