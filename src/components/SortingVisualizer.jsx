import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { bubbleSort } from '../algorithms/sorting/bubbleSort';
 import { selectionSort } from '../algorithms/sorting/selectionSort';
 import { insertionSort } from '../algorithms/sorting/insertionSort';
 import { quickSort } from '../algorithms/sorting/quickSort';
 import { mergeSort } from '../algorithms/sorting/mergeSort';
 import Controls from './Control';


const SortingVisualizer = () => {
  // ------------------ STATE ------------------
  const [array, setArray] = useState([]);
  const [arraySize, setArraySize] = useState(50);
  const [algorithm, setAlgorithm] = useState('bubbleSort');
  const [sorting, setSorting] = useState(false);
  const [speed, setSpeed] = useState(50);
  const [colorTheme, setColorTheme] = useState('default');
  const [comparisons, setComparisons] = useState(0);
  const [swaps, setSwaps] = useState(0);
  const [timeTaken, setTimeTaken] = useState(0);
  const animationRef = useRef(null);

  // ------------------ THEMES ------------------
  const themes = useMemo(() => ({
    default: {
      primary: '#3b82f6',
      secondary: '#ef4444',
      sorted: '#10b981',
      comparing: '#f59e0b',
    },
    dark: {
      primary: '#6b7280',
      secondary: '#ef4444',
      sorted: '#10b981',
      comparing: '#f59e0b',
    },
    pastel: {
      primary: '#a5b4fc',
      secondary: '#fca5a5',
      sorted: '#86efac',
      comparing: '#fcd34d',
    },
    neon: {
      primary: '#06b6d4',
      secondary: '#d946ef',
      sorted: '#22c55e',
      comparing: '#facc15',
    },
  }), []);

  // ------------------ RESET ARRAY ------------------
  const resetArray = useCallback(() => {
    if (sorting) return;

    const newArray = Array.from({ length: arraySize }, () => ({
      value: Math.floor(Math.random() * 100) + 5,
      color: themes[colorTheme].primary,
    }));

    setArray(newArray);
    setComparisons(0);
    setSwaps(0);
    setTimeTaken(0);
  }, [arraySize, colorTheme, sorting, themes]);

  useEffect(() => {
    resetArray();
  }, [resetArray]);

  // ------------------ ALGORITHMS MAP ------------------
  const algorithms = {
    bubbleSort,
    selectionSort,
    insertionSort,
    mergeSort,
    quickSort,
  };

  // ------------------ SORTING HANDLER ------------------
  const startSorting = async () => {
    if (sorting) return;

    setSorting(true);
    setComparisons(0);
    setSwaps(0);
    setTimeTaken(0);

    const arr = JSON.parse(JSON.stringify(array));
    const startTime = performance.now();

    await algorithms[algorithm](arr, setArray, setComparisons, setSwaps, speed, themes[colorTheme]);

    setTimeTaken((performance.now() - startTime) / 1000);
    setSorting(false);
  };

  const stopSorting = () => {
    setSorting(false);
    if (animationRef.current) cancelAnimationFrame(animationRef.current);
  };

  // ------------------ RENDER ------------------
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm py-4">
        <h1 className="text-3xl font-bold text-center text-gray-800">
          Algorithm Visualizer
        </h1>
      </header>

      {/* Controls */}
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Array Size */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Array Size: {arraySize}
              </label>
              <input
                type="range"
                min="5"
                max="100"
                value={arraySize}
                onChange={(e) => setArraySize(Number(e.target.value))}
                disabled={sorting}
                className="w-full"
              />
            </div>

            {/* Algorithm */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Algorithm
              </label>
              <select
                value={algorithm}
                onChange={(e) => setAlgorithm(e.target.value)}
                disabled={sorting}
                className="w-full p-2 border rounded-md"
              >
                {Object.keys(algorithms).map((algo) => (
                  <option key={algo} value={algo}>
                    {algo.charAt(0).toUpperCase() + algo.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Speed */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Speed: {speed}ms
              </label>
              <input
                type="range"
                min="1"
                max="100"
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                disabled={sorting}
                className="w-full"
              />
            </div>

            {/* Theme */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Theme
              </label>
              <select
                value={colorTheme}
                onChange={(e) => setColorTheme(e.target.value)}
                disabled={sorting}
                className="w-full p-2 border rounded-md"
              >
                {Object.keys(themes).map((theme) => (
                  <option key={theme} value={theme}>
                    {theme.charAt(0).toUpperCase() + theme.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mt-6">
            <button
              onClick={resetArray}
              disabled={sorting}
              className="px-4 py-2 rounded bg-blue-600 text-white disabled:bg-gray-300"
            >
              Generate New Array
            </button>
            <button
              onClick={startSorting}
              disabled={sorting}
              className="px-4 py-2 rounded bg-green-600 text-white disabled:bg-gray-300"
            >
              Start Sorting
            </button>
            <button
              onClick={stopSorting}
              disabled={!sorting}
              className="px-4 py-2 rounded bg-red-600 text-white disabled:bg-gray-300"
            >
              Stop
            </button>
          </div>
        </div>

        {/* Visualization */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex items-end justify-center h-96">
            {array.map((item, idx) => (
              <div
                key={idx}
                className="flex-1 mx-0.5 border"
                style={{
                  height: `${item.value}%`,
                  backgroundColor: item.color,
                  transition: 'height 0.1s ease, background-color 0.1s ease',
                }}
              />
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard label="Comparisons" value={comparisons} color="text-blue-600" />
          <StatCard label="Swaps" value={swaps} color="text-green-600" />
          <StatCard label="Time Taken" value={`${timeTaken.toFixed(2)}s`} color="text-purple-600" />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white shadow-sm py-4 text-center text-gray-600">
        Algorithm Visualizer © {new Date().getFullYear()}
      </footer>
    </div>
  );
};

// ------------------ SMALL COMPONENT ------------------
const StatCard = ({ label, value, color }) => (
  <div className="bg-white rounded-lg shadow-md p-6 text-center">
    <h3 className="text-lg font-medium text-gray-700 mb-2">{label}</h3>
    <p className={`text-3xl font-bold ${color}`}>{value}</p>
  </div>
);

export default SortingVisualizer;