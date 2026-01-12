import React, { useState } from 'react';
import { TreeView } from './components/TreeView';
import { generateInitialData } from './utils/mockApi';
import { TreeNode } from './components/TreeView/types';
import './App.css';

function App() {
  const [treeData, setTreeData] = useState<TreeNode[]>(() => generateInitialData());

  const handleDataChange = (newData: TreeNode[]) => {
    setTreeData(newData);
    console.log('Tree data updated:', newData);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Tree View Component</h1>
      </header>

      <main className="app-main">
        <TreeView data={treeData} onDataChange={handleDataChange} />
      </main>
    </div>
  );
}

export default App;
