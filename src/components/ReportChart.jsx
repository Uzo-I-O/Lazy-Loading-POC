import React from 'react';

const ReportChart = (props) => {
  return (
    <div style={{ 
      padding: '20px', 
      border: '2px solid #4CAF50', 
      borderRadius: '8px', 
      margin: '10px',
      backgroundColor: '#f0f8f0'
    }}>
      <h2>📊 Report Chart Component</h2>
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

export default ReportChart;

