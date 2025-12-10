import React from 'react';

const Analytics = (props) => {
  return (
    <div style={{ 
      padding: '20px', 
      border: '2px solid #9C27B0', 
      borderRadius: '8px', 
      margin: '10px',
      backgroundColor: '#f3e5f5'
    }}>
      <h2>📈 Analytics Component</h2>
      <p>This component was lazy loaded when you switched to this tab!</p>
      <div style={{ marginTop: '15px', padding: '10px', background: '#e1bee7', borderRadius: '4px' }}>
        <p><strong>Performance Metrics:</strong></p>
        <ul style={{ marginTop: '10px' }}>
          <li>Component loaded on-demand</li>
          <li>Reduced initial bundle size</li>
          <li>Faster initial page load</li>
        </ul>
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

export default Analytics;

