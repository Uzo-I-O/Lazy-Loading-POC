import React from 'react';

const Dashboard = (props) => {
  return (
    <div style={{ 
      padding: '20px', 
      border: '2px solid #FF9800', 
      borderRadius: '8px', 
      margin: '10px',
      backgroundColor: '#fff8f0'
    }}>
      <h2>📊 Dashboard Component</h2>
      <p>This component was lazy loaded when you switched to this tab!</p>
      <div style={{ marginTop: '15px', padding: '10px', background: '#ffe0b2', borderRadius: '4px' }}>
        <p><strong>Lazy Loading in Action:</strong></p>
        <p>Check the Network tab - this component only loaded when you clicked this tab!</p>
      </div>
      {props && Object.keys(props).length > 0 && (
        <div style={{ marginTop: '15px' }}>
          <strong>Props received:</strong>
          <pre>{JSON.stringify(props, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};

export default Dashboard;

