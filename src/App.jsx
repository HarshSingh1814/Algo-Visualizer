import React from 'react';
import SortingVisualizer from './components/SortingVisualizer';
import PathfindingVisualizer from './components/PathfindingVisualizer';
import Header from './components/Header';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col">
      <Header />
      <main className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 flex-grow">
        <SortingVisualizer />
        <PathfindingVisualizer />
      </main>
      <Footer />
    </div>
  );
}