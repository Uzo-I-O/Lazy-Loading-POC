import React, { useState, useEffect } from 'react';
import LazyComponent from './components/LazyComponent';
import layoutConfig from './layout.json';
import './App.css';

function App() {
  const [config, setConfig] = useState(null);
  const [activeTab, setActiveTab] = useState(null);

  useEffect(() => {
    // Load layout configuration
    setConfig(layoutConfig);
    // Set first tab as active by default
    if (layoutConfig.tabs && layoutConfig.tabs.length > 0) {
      setActiveTab(layoutConfig.tabs[0].id);
    }
  }, []);

  if (!config || !activeTab) {
    return <div className="loading">Loading configuration...</div>;
  }

  const currentTab = config.tabs.find(tab => tab.id === activeTab);

  return (
    <div className="app">
      <header className="app-header">
        <h1>🚀 Lazy Loading POC</h1>
        <p>Switch tabs to see components load dynamically on demand</p>
      </header>
      
      <div className="tabs-container">
        <div className="tabs">
          {config.tabs.map((tab) => (
            <button
              key={tab.id}
              className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <main className="app-main">
        <div className="tab-content">
          {currentTab && (
            <>
              <h3 className="tab-title">Active Tab: {currentTab.label}</h3>
              {currentTab.layout.map((item, index) => (
                <LazyComponent 
                  key={index}
                  component={item.component} 
                  props={item.props || {}}
                />
              ))}
            </>
          )}
        </div>
      </main>
      
      <footer className="app-footer">
        <p>💡 Tip: Open DevTools Network tab and switch between tabs to see components loading on demand!</p>
      </footer>
    </div>
  );
}

export default App;

