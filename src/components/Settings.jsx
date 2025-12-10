import React from 'react';

const Settings = (props) => {
  return (
    <div style={{ 
      padding: '20px', 
      border: '2px solid #F44336', 
      borderRadius: '8px', 
      margin: '10px',
      backgroundColor: '#ffebee'
    }}>
      <h2>⚙️ Settings Component</h2>
      <p>This component was lazy loaded when you switched to this tab!</p>
      <div style={{ marginTop: '15px', padding: '10px', background: '#ffcdd2', borderRadius: '4px' }}>
        <p><strong>Settings Options:</strong></p>
        <ul style={{ marginTop: '10px' }}>
          <li>User Preferences</li>
          <li>Theme Configuration</li>
          <li>Notification Settings</li>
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

export default Settings;

