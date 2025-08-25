import React from 'react';
import SortingVisualizer from './components/SortingVisualizer';
import PathfindingVisualizer from './components/PathfindingVisualizer';
import Header from './components/Header';
import CodeEditor from './components/CodeEditor';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Header />
      <main className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-6">
        <SortingVisualizer />
        <PathfindingVisualizer />
        <CodeEditor />
      </main>
    </div>
  );
}