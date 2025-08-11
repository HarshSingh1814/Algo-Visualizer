// import React, { useState, useEffect } from 'react';
// import { bubbleSort } from '../algorithms/sorting/bubbleSort';
// import { selectionSort } from '../algorithms/sorting/selectionSort';
// import { insertionSort } from '../algorithms/sorting/insertionSort';
// import { quickSort } from '../algorithms/sorting/quickSort';
// import { mergeSort } from '../algorithms/sorting/mergeSort';
// import Controls from './Control';

// const algorithms = {
//   'Bubble Sort': bubbleSort,
//   'Selection Sort': selectionSort,
//   'Insertion Sort': insertionSort,
//   'Merge Sort': mergeSort,
//   'Quick Sort': quickSort
// };

// export default function SortingVisualizer() {
//   const [array, setArray] = useState([]);
//   const [size, setSize] = useState(20);
//   const [speed , setSpeed ] = useState(50);
//   const [isSorting, setIsSorting] = useState(false);
//   const [selectedAlgo, setSelectedAlgo] = useState('Bubble Sort');
//   const [timer, setTimer] = useState(0)

//   useEffect(() => {
//     generateArray(size);
//   }, [size]);

//   const generateArray = (newSize = size) => {
//     const arr = Array.from({ length: newSize }, () => Math.floor(Math.random() * 200));
//     setArray(arr);
// setTimer(0);
//   };

//   const handleSort = async () => {
//     setIsSorting(true);
//     const sortFunction = algorithms[selectedAlgo];
//     const animations = sortFunction(array.slice());
//        const delay = 101 - speed; 
//        const startTime = performance.now(); 

//     for (let i = 0; i < animations.length; i++) {
//       await new Promise(resolve => setTimeout(resolve, 30));
//       setArray([...animations[i]]);
//     }
// const endTime = performance.now(); // End ⏱️
//     const duration = ((endTime - startTime) / 1000).toFixed(2); 
//     setTimer(parseFloat(duration));
//     setIsSorting(false);
//   };

//   return (
//     <section className="bg-white shadow rounded p-4">
//       <h2 className="text-xl font-semibold mb-4">Sorting Visualizer</h2>

//       {/* Algo Selection Dropdown */}
//       <div className="mb-4">
//         <label className="block font-medium mb-1">Select Algorithm:</label>
//         <select
//           value={selectedAlgo}
//           onChange={(e) => setSelectedAlgo(e.target.value)}
//           className="border p-2 rounded w-full md:w-1/2"
//           disabled={isSorting}
//         >
//           {Object.keys(algorithms).map((algo, idx) => (
//             <option key={idx} value={algo}>{algo}</option>
//           ))}
//         </select>
//       </div>

//       {/* Sorting Bars */}
//       <div className="flex items-end space-x-1 h-64 border-b mb-4">
//         {array.map((value, idx) => (
//           <div
//             key={idx}
//             className="bg-blue-500 w-2"
//             style={{ height: `${value}px` }}
//           ></div>
//         ))}
//       </div>

//       {/* Controls */}
//       <Controls
//         size={size}
//         setSize={setSize}
//         onGenerate={() => generateArray(size)}
//         onSort={handleSort}
//         disabled={isSorting}
//         setSpeed={setSpeed}
//         speed ={speed}
//        timer={timer}
//       />
//     </section>
//   );
// }




import React, { useState, useEffect } from 'react';
import { bubbleSort } from '../algorithms/sorting/bubbleSort';
import { selectionSort } from '../algorithms/sorting/selectionSort';
import { insertionSort } from '../algorithms/sorting/insertionSort';
import { quickSort } from '../algorithms/sorting/quickSort';
import { mergeSort } from '../algorithms/sorting/mergeSort';
import Controls from './Control';

const App = () => {
  // State management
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

  // Color themes
  const themes = {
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
  };

  // Initialize/reset array
  const resetArray = () => {
    if (sorting) return;
    
    const newArray = [];
    for (let i = 0; i < arraySize; i++) {
      newArray.push({
        value: Math.floor(Math.random() * 100) + 5,
        color: themes[colorTheme].primary,
      });
    }
    setArray(newArray);
    setComparisons(0);
    setSwaps(0);
    setTimeTaken(0);
  };

  // Generate new array when size changes
  useEffect(() => {
    resetArray();
  }, [arraySize]);

  // Algorithm implementations with visualization
  const algorithms = {
    async bubbleSort(arr) {
      let n = arr.length;
      let tempComparisons = 0;
      let tempSwaps = 0;
      const startTime = performance.now();
      
      for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
          tempComparisons++;
          setComparisons(tempComparisons);
          
          // Highlight comparing elements
          arr[j].color = themes[colorTheme].comparing;
          arr[j + 1].color = themes[colorTheme].comparing;
          setArray([...arr]);
          
          await new Promise(resolve => 
            setTimeout(resolve, 110 - speed)
          );
          
          if (arr[j].value > arr[j + 1].value) {
            tempSwaps++;
            setSwaps(tempSwaps);
            
            // Swap elements
            let temp = arr[j];
            arr[j] = arr[j + 1];
            arr[j + 1] = temp;
            
            setArray([...arr]);
            await new Promise(resolve => 
              setTimeout(resolve, 110 - speed)
            );
          }
          
          // Reset colors if not sorted
          if (arr[j].color !== themes[colorTheme].sorted) {
            arr[j].color = themes[colorTheme].primary;
          }
          if (arr[j + 1].color !== themes[colorTheme].sorted) {
            arr[j + 1].color = themes[colorTheme].primary;
          }
        }
        // Mark last element as sorted
        arr[n - i - 1].color = themes[colorTheme].sorted;
      }
      
      // Mark first element as sorted
      arr[0].color = themes[colorTheme].sorted;
      setArray([...arr]);
      setTimeTaken((performance.now() - startTime) / 1000);
    },

    async selectionSort(arr) {
      let n = arr.length;
      let tempComparisons = 0;
      let tempSwaps = 0;
      const startTime = performance.now();
      
      for (let i = 0; i < n - 1; i++) {
        let minIdx = i;
        
        // Highlight current minimum
        arr[minIdx].color = themes[colorTheme].comparing;
        setArray([...arr]);
        await new Promise(resolve => 
          setTimeout(resolve, 110 - speed)
        );
        
        for (let j = i + 1; j < n; j++) {
          tempComparisons++;
          setComparisons(tempComparisons);
          
          // Highlight comparing elements
          arr[j].color = themes[colorTheme].comparing;
          setArray([...arr]);
          await new Promise(resolve => 
            setTimeout(resolve, 110 - speed)
          );
          
          if (arr[j].value < arr[minIdx].value) {
            // Reset previous min color
            if (minIdx !== i) {
              arr[minIdx].color = themes[colorTheme].primary;
            }
            minIdx = j;
          } else {
            // Reset non-min elements
            arr[j].color = themes[colorTheme].primary;
          }
          
          // Highlight new min
          arr[minIdx].color = themes[colorTheme].comparing;
          setArray([...arr]);
        }
        
        if (minIdx !== i) {
          tempSwaps++;
          setSwaps(tempSwaps);
          
          // Swap elements
          let temp = arr[i];
          arr[i] = arr[minIdx];
          arr[minIdx] = temp;
        }
        
        // Mark sorted element
        arr[i].color = themes[colorTheme].sorted;
        
        // Reset colors
        if (minIdx !== i) {
          arr[minIdx].color = themes[colorTheme].primary;
        }
        
        setArray([...arr]);
        await new Promise(resolve => 
          setTimeout(resolve, 110 - speed)
        );
      }
      
      // Mark last element as sorted
      arr[n - 1].color = themes[colorTheme].sorted;
      setArray([...arr]);
      setTimeTaken((performance.now() - startTime) / 1000);
    },

    async insertionSort(arr) {
      let n = arr.length;
      let tempComparisons = 0;
      let tempSwaps = 0;
      const startTime = performance.now();
      
      for (let i = 1; i < n; i++) {
        let key = arr[i];
        let j = i - 1;
        
        // Highlight key element
        key.color = themes[colorTheme].comparing;
        setArray([...arr]);
        await new Promise(resolve => 
          setTimeout(resolve, 110 - speed)
        );
        
        while (j >= 0 && arr[j].value > key.value) {
          tempComparisons++;
          setComparisons(tempComparisons);
          
          // Highlight comparing elements
          arr[j].color = themes[colorTheme].comparing;
          setArray([...arr]);
          await new Promise(resolve => 
            setTimeout(resolve, 110 - speed)
          );
          
          arr[j + 1] = arr[j];
          tempSwaps++;
          setSwaps(tempSwaps);
          
          // Reset color after move
          arr[j].color = themes[colorTheme].primary;
          setArray([...arr]);
          await new Promise(resolve => 
            setTimeout(resolve, 110 - speed)
          );
          
          j--;
        }
        
        arr[j + 1] = key;
        
        // Mark sorted elements
        for (let k = 0; k <= i; k++) {
          arr[k].color = themes[colorTheme].sorted;
        }
        
        setArray([...arr]);
        await new Promise(resolve => 
          setTimeout(resolve, 110 - speed)
        );
      }
      setTimeTaken((performance.now() - startTime) / 1000);
    }
  };

  // Start sorting
  const startSorting = async () => {
    if (sorting) return;
    
    setSorting(true);
    setComparisons(0);
    setSwaps(0);
    setTimeTaken(0);
    
    // Create a copy of the array to avoid direct state mutation
    const arr = JSON.parse(JSON.stringify(array));
    
    await algorithms[algorithm](arr);
    setSorting(false);
  };

  // Stop sorting
  const stopSorting = () => {
    setSorting(false);
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm py-4">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-center text-gray-800">
            Algorithm Visualizer
          </h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-8">
        {/* Controls Panel */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Array Size Control */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Array Size: {arraySize}
              </label>
              <input
                type="range"
                min="5"
                max="100"
                value={arraySize}
                onChange={(e) => setArraySize(parseInt(e.target.value))}
                disabled={sorting}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* Algorithm Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Algorithm
              </label>
              <select
                value={algorithm}
                onChange={(e) => setAlgorithm(e.target.value)}
                disabled={sorting}
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="bubbleSort">Bubble Sort</option>
                <option value="selectionSort">Selection Sort</option>
                <option value="insertionSort">Insertion Sort</option>
              </select>
            </div>

            {/* Speed Control */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Speed: {speed}ms
              </label>
              <input
                type="range"
                min="1"
                max="100"
                value={speed}
                onChange={(e) => setSpeed(parseInt(e.target.value))}
                disabled={sorting}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* Color Theme */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Color Theme
              </label>
              <select
                value={colorTheme}
                onChange={(e) => {
                  setColorTheme(e.target.value);
                  resetArray();
                }}
                disabled={sorting}
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {Object.keys(themes).map((theme) => (
                  <option key={theme} value={theme}>
                    {theme.charAt(0).toUpperCase() + theme.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mt-6">
            <button
              onClick={resetArray}
              disabled={sorting}
              className={`px-4 py-2 rounded-md font-medium ${
                sorting
                  ? 'bg-gray-300 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              Generate New Array
            </button>
            <button
              onClick={startSorting}
              disabled={sorting}
              className={`px-4 py-2 rounded-md font-medium ${
                sorting
                  ? 'bg-gray-300 cursor-not-allowed'
                  : 'bg-green-600 hover:bg-green-700 text-white'
              }`}
            >
              Start Sorting
            </button>
            <button
              onClick={stopSorting}
              disabled={!sorting}
              className={`px-4 py-2 rounded-md font-medium ${
                !sorting
                  ? 'bg-gray-300 cursor-not-allowed'
                  : 'bg-red-600 hover:bg-red-700 text-white'
              }`}
            >
              Stop
            </button>
          </div>
        </div>

        {/* Visualization Area */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex items-end justify-center h-96">
            {array.map((item, idx) => (
              <div
                key={idx}
                className="flex-1 mx-0.5 bg-blue-500 border border-gray-100"
                style={{
                  height: `${item.value}%`,
                  backgroundColor: item.color,
                  transition: 'height 0.1s ease, background-color 0.1s ease',
                }}
              ></div>
            ))}
          </div>
        </div>

        {/* Stats Panel */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <h3 className="text-lg font-medium text-gray-700 mb-2">
              Comparisons
            </h3>
            <p className="text-3xl font-bold text-blue-600">{comparisons}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <h3 className="text-lg font-medium text-gray-700 mb-2">Swaps</h3>
            <p className="text-3xl font-bold text-green-600">{swaps}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <h3 className="text-lg font-medium text-gray-700 mb-2">
              Time Taken
            </h3>
            <p className="text-3xl font-bold text-purple-600">
              {timeTaken.toFixed(2)}s
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white shadow-sm py-4">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p>Algorithm Visualizer © {new Date().getFullYear()}</p>
        </div>
      </footer>
    </div>
  );
};

export default App;