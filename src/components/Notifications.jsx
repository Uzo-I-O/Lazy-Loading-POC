import React from 'react';

const Notifications = (props) => {
  return (
    <div style={{ 
      padding: '20px', 
      border: '2px solid #4CAF50', 
      borderRadius: '8px', 
      margin: '10px',
      backgroundColor: '#e8f5e9'
    }}>
      <h2>🔔 Notifications Component</h2>
      <p>This component was lazy loaded when you switched to this tab!</p>
      <div style={{ marginTop: '15px', padding: '10px', background: '#c8e6c9', borderRadius: '4px' }}>
        <p><strong>Recent Notifications:</strong></p>
        <ul style={{ marginTop: '10px' }}>
          <li>New message received</li>
          <li>Task completed</li>
          <li>System update available</li>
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

export default Notifications;

