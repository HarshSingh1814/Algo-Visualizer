import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { bubbleSort } from '../algorithms/sorting/bubbleSort';
 import { selectionSort } from '../algorithms/sorting/selectionSort';
 import { insertionSort } from '../algorithms/sorting/insertionSort';
 import { quickSort } from '../algorithms/sorting/quickSort';
 import { mergeSort } from '../algorithms/sorting/mergeSort';
 import Controls from './Control';
 import CodeVisualizer from './CodeVisualizer';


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
  const [code, setCode] = useState('');
  const [currentLine, setCurrentLine] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const animationRef = useRef(null);
  const speedRef = useRef(speed);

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

  const algorithmCode = useMemo(() => ({
    bubbleSort: `export async function bubbleSort(
  arr,
  setArray,
  setComparisons,
  setSwaps,
  speed,
  theme,
  setCurrentLine
) {
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      setCurrentLine(18);
      comparisons++;

      // Highlight comparing
      arr[j].color = theme.comparing;
      arr[j + 1].color = theme.comparing;
      setArray([...arr]);
      await new Promise((resolve) => setTimeout(resolve, speed));

      if (arr[j].value > arr[j + 1].value) {
        setCurrentLine(28);
        swaps++;
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }

      // Reset colors
      arr[j].color = theme.primary;
      arr[j + 1].color = theme.primary;
      setArray([...arr]);
    }

    // Mark sorted
    arr[n - i - 1].color = theme.sorted;
  }

  // Final element also sorted
  arr[0].color = theme.sorted;
  setArray([...arr]);
  setComparisons(comparisons);
  setSwaps(swaps);
  setCurrentLine(null);
}`,
    selectionSort: `export async function selectionSort(
  arr,
  setArray,
  setComparisons,
  setSwaps,
  speed,
  theme,
  setCurrentLine
) {
  let comparisons = 0;
  let swaps = 0;
  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    arr[i].color = theme.comparing;

    for (let j = i + 1; j < n; j++) {
      setCurrentLine(21);
      comparisons++;
      arr[j].color = theme.comparing;
      setArray([...arr]);
      await new Promise((resolve) => setTimeout(resolve, speed));

      if (arr[j].value < arr[minIdx].value) {
        setCurrentLine(28);
        minIdx = j;
      }

      arr[j].color = theme.primary;
    }

    if (minIdx !== i) {
      setCurrentLine(36);
      swaps++;
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
    }

    arr[i].color = theme.sorted;
  }

  arr[n - 1].color = theme.sorted;
  setArray([...arr]);
  setComparisons(comparisons);
  setSwaps(swaps);
  setCurrentLine(null);
}`,
    insertionSort: `export async function insertionSort(
  arr,
  setArray,
  setComparisons,
  setSwaps,
  speed,
  theme,
  setCurrentLine
) {
  let comparisons = 0;
  let swaps = 0;
  const n = arr.length;

  for (let i = 1; i < n; i++) {
    let key = arr[i];
    let j = i - 1;

    while (j >= 0 && arr[j].value > key.value) {
      setCurrentLine(20);
      comparisons++;
      arr[j + 1] = arr[j];
      arr[j + 1].color = theme.comparing;
      setArray([...arr]);
      await new Promise((resolve) => setTimeout(resolve, speed));

      arr[j + 1].color = theme.primary;
      swaps++;
      j--;
    }
    arr[j + 1] = key;
  }

  // Mark all sorted
  arr.forEach((bar) => (bar.color = theme.sorted));
  setArray([...arr]);
  setComparisons(comparisons);
  setSwaps(swaps);
  setCurrentLine(null);
}`,
    quickSort: `export async function quickSort(
  arr,
  setArray,
  setComparisons,
  setSwaps,
  speed,
  theme,
  setCurrentLine
) {
  let comparisons = 0;
  let swaps = 0;

  async function partition(low, high) {
    let pivot = arr[high];
    pivot.color = theme.comparing;
    let i = low - 1;

    for (let j = low; j < high; j++) {
      setCurrentLine(20);
      comparisons++;
      arr[j].color = theme.comparing;
      setArray([...arr]);
      await new Promise((resolve) => setTimeout(resolve, speed));

      if (arr[j].value < pivot.value) {
        setCurrentLine(27);
        i++;
        swaps++;
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      arr[j].color = theme.primary;
    }

    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    swaps++;
    return i + 1;
  }

  async function quick(low, high) {
    if (low < high) {
      setCurrentLine(43);
      let pi = await partition(low, high);
      await quick(low, pi - 1);
      await quick(pi + 1, high);
    }
  }

  await quick(0, arr.length - 1);

  arr.forEach((bar) => (bar.color = theme.sorted));
  setArray([...arr]);
  setComparisons(comparisons);
  setSwaps(swaps);
  setCurrentLine(null);
}`,
    mergeSort: `export async function mergeSort(
  arr,
  setArray,
  setComparisons,
  setSwaps,
  speed,
  theme,
  setCurrentLine
) {
  let comparisons = 0;
  let swaps = 0;

  async function merge(start, mid, end) {
    let left = arr.slice(start, mid + 1);
    let right = arr.slice(mid + 1, end + 1);

    let i = 0, j = 0, k = start;

    while (i < left.length && j < right.length) {
      setCurrentLine(20);
      comparisons++;
      left[i].color = right[j].color = theme.comparing;
      setArray([...arr]);
      await new Promise((resolve) => setTimeout(resolve, speed));

      if (left[i].value <= right[j].value) {
        setCurrentLine(27);
        arr[k++] = left[i++];
      } else {
        arr[k++] = right[j++];
        swaps++;
      }
      setArray([...arr]);
    }

    while (i < left.length) arr[k++] = left[i++];
    while (j < right.length) arr[k++] = right[j++];
  }

  async function divide(start, end) {
    if (start >= end) return;
    setCurrentLine(45);
    let mid = Math.floor((start + end) / 2);
    await divide(start, mid);
    await divide(mid + 1, end);
    await merge(start, mid, end);
  }

  await divide(0, arr.length - 1);

  arr.forEach((bar) => (bar.color = theme.sorted));
  setArray([...arr]);
  setComparisons(comparisons);
  setSwaps(swaps);
  setCurrentLine(null);
}`,
  }), []);

  useEffect(() => {
    setCode(algorithmCode[algorithm]);
  }, [algorithm, algorithmCode]);

  // ------------------ SORTING HANDLER ------------------
  const startSorting = async () => {
    if (sorting) return;

    setSorting(true);
    setComparisons(0);
    setSwaps(0);
    setTimeTaken(0);
    setCurrentLine(null);

    const arr = JSON.parse(JSON.stringify(array));
    const startTime = performance.now();

    await algorithms[algorithm](arr, setArray, setComparisons, setSwaps, speed, themes[colorTheme], setCurrentLine, delay);

    setTimeTaken((performance.now() - startTime) / 1000);
    setSorting(false);
    setCurrentLine(null);
  };

  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  const pauseSorting = () => {
    setIsPaused(true);
  };

  const resumeSorting = () => {
    setIsPaused(false);
  };

  const stopSorting = () => {
    setSorting(false);
    setIsPaused(false);
    if (animationRef.current) cancelAnimationFrame(animationRef.current);
  };

  const delay = (ms) => {
    return new Promise(resolve => {
      const check = () => {
        if (isPaused) {
          requestAnimationFrame(check);
        } else {
          setTimeout(resolve, ms);
        }
      };
      check();
    });
  };

  // ------------------ RENDER ------------------
  return (
    <div className="flex flex-col">
      {/* Controls */}
      <main className="flex-grow container mx-auto px-4 py-8">
      <Controls
          arraySize={arraySize}
          setArraySize={setArraySize}
          algorithm={algorithm}
          setAlgorithm={setAlgorithm}
          algorithms={algorithms}
          sorting={sorting}
          speed={speed}
          setSpeed={setSpeed}
          colorTheme={colorTheme}
          setColorTheme={setColorTheme}
          themes={themes}
          resetArray={resetArray}
          startSorting={startSorting}
          stopSorting={stopSorting}
          pauseSorting={pauseSorting}
          resumeSorting={resumeSorting}
          isPaused={isPaused}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Visualization */}
          <div className="bg-white rounded-lg shadow-md p-6">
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
          <CodeVisualizer code={code} currentLine={currentLine} />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard label="Comparisons" value={comparisons} color="text-blue-600" />
          <StatCard label="Swaps" value={swaps} color="text-green-600" />
          <StatCard label="Time Taken" value={`${timeTaken.toFixed(2)}s`} color="text-purple-600" />
        </div>
      </main>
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