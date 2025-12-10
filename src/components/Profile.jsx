import React from 'react';

const Profile = (props) => {
  return (
    <div style={{ 
      padding: '20px', 
      border: '2px solid #00BCD4', 
      borderRadius: '8px', 
      margin: '10px',
      backgroundColor: '#e0f7fa'
    }}>
      <h2>👤 Profile Component</h2>
      <p>This component was lazy loaded when you switched to this tab!</p>
      <div style={{ marginTop: '15px', padding: '10px', background: '#b2ebf2', borderRadius: '4px' }}>
        <p><strong>User Information:</strong></p>
        <ul style={{ marginTop: '10px' }}>
          <li>Personal Details</li>
          <li>Account Settings</li>
          <li>Activity History</li>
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

export default Profile;

