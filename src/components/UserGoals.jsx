import React from 'react';

const UserGoals = (props) => {
  return (
    <div style={{ 
      padding: '20px', 
      border: '2px solid #2196F3', 
      borderRadius: '8px', 
      margin: '10px',
      backgroundColor: '#f0f4ff'
    }}>
      <h2>🎯 User Goals Component</h2>
      <p>This component was lazy loaded!</p>
      {props && Object.keys(props).length > 0 && (
        <div>
          <strong>Props received:</strong>
          <pre>{JSON.stringify(props, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};

export default UserGoals;

