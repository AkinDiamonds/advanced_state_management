import React, { useState } from 'react';
import Exercise1UI from './exercise1/Exercise1UI';
import Exercise2UI from './exercise2/Exercise2UI';
import Exercise3UI from './exercise3/Exercise3UI';

function App() {
  const [activeTab, setActiveTab] = useState(1);

  return (
    <div>
      <nav style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <button onClick={() => setActiveTab(1)}>Task 1 (Zustand)</button>
        <button onClick={() => setActiveTab(2)}>Task 2 (Redux)</button>
        <button onClick={() => setActiveTab(3)}>Task 3 (Multi-Store)</button>
      </nav>

      {activeTab === 1 && <Exercise1UI />}
      {activeTab === 2 && <Exercise2UI />}
      {activeTab === 3 && <Exercise3UI />}
    </div>
  );
}

export default App;
