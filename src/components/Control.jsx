import React from 'react';

export default function Controls({
  algorithm,
  setAlgorithm,
  size,
  setSize,
  speed,
  setSpeed,
  onGenerate,
  onSort,
  disabled,
  timer // ⏱️ Add timer prop here
}) {
  return (
    <div className="flex flex-col md:flex-row items-center gap-4">
      {/* Size input */}
      <label>
        Size:
        <input
          type="number"
          value={size}
          onChange={(e) => setSize(Number(e.target.value))}
          min={5}
          max={100}
          className="border px-2 py-1 w-20"
          disabled={disabled}
        />
      </label>

      {/* Speed range */}
      <label>
        Speed:
        <input
          type="range"
          min="1"
          max="100"
          value={speed}
          onChange={(e) => setSpeed(Number(e.target.value))}
          disabled={disabled}
          className="mx-2"
        />
      </label>

      {/* Timer display */}
      <div className="text-sm text-gray-700">
        ⏱️ Time: <span className="font-mono">{timer.toFixed(2)}s</span>
      </div>

      {/* Buttons */}
      <button
        className="bg-gray-200 px-4 py-1 rounded"
        onClick={onGenerate}
        disabled={disabled}
      >
        Generate
      </button>
      <button
        className="bg-blue-600 text-white px-4 py-1 rounded"
        onClick={onSort}
        disabled={disabled}
      >
        Sort
      </button>
    </div>
  );
}




// import React from 'react';

// const Controls = ({
//   arraySize,
//   setArraySize,
//   algorithm,
//   setAlgorithm,
//   sorting,
//   speed,
//   setSpeed,
//   colorTheme,
//   setColorTheme,
//   themes,
//   resetArray,
//   startSorting,
//   stopSorting,
//   comparisons,
//   swaps,
//   timeTaken
// }) => {
//   return (
//     <div className="bg-white rounded-lg shadow-md p-6 mb-8">
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         {/* Array Size Control */}
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-1">
//             Array Size: {arraySize}
//           </label>
//           <input
//             type="range"
//             min="5"
//             max="100"
//             value={arraySize}
//             onChange={(e) => setArraySize(parseInt(e.target.value))}
//             disabled={sorting}
//             className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
//           />
//         </div>

//         {/* Algorithm Selection */}
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-1">
//             Algorithm
//           </label>
//           <select
//             value={algorithm}
//             onChange={(e) => setAlgorithm(e.target.value)}
//             disabled={sorting}
//             className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//           >
//             <option value="bubbleSort">Bubble Sort</option>
//             <option value="selectionSort">Selection Sort</option>
//             <option value="insertionSort">Insertion Sort</option>
//           </select>
//         </div>

//         {/* Speed Control */}
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-1">
//             Speed: {speed}ms
//           </label>
//           <input
//             type="range"
//             min="1"
//             max="100"
//             value={speed}
//             onChange={(e) => setSpeed(parseInt(e.target.value))}
//             disabled={sorting}
//             className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
//           />
//         </div>

//         {/* Color Theme */}
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-1">
//             Color Theme
//           </label>
//           <select
//             value={colorTheme}
//             onChange={(e) => {
//               setColorTheme(e.target.value);
//               resetArray();
//             }}
//             disabled={sorting}
//             className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//           >
//             {Object.keys(themes).map((theme) => (
//               <option key={theme} value={theme}>
//                 {theme.charAt(0).toUpperCase() + theme.slice(1)}
//               </option>
//             ))}
//           </select>
//         </div>
//       </div>

//       {/* Action Buttons */}
//       <div className="flex flex-wrap justify-center gap-4 mt-6">
//         <button
//           onClick={resetArray}
//           disabled={sorting}
//           className={`px-4 py-2 rounded-md font-medium ${
//             sorting
//               ? 'bg-gray-300 cursor-not-allowed'
//               : 'bg-blue-600 hover:bg-blue-700 text-white'
//           }`}
//         >
//           Generate New Array
//         </button>
//         <button
//           onClick={startSorting}
//           disabled={sorting}
//           className={`px-4 py-2 rounded-md font-medium ${
//             sorting
//               ? 'bg-gray-300 cursor-not-allowed'
//               : 'bg-green-600 hover:bg-green-700 text-white'
//           }`}
//         >
//           Start Sorting
//         </button>
//         <button
//           onClick={stopSorting}
//           disabled={!sorting}
//           className={`px-4 py-2 rounded-md font-medium ${
//             !sorting
//               ? 'bg-gray-300 cursor-not-allowed'
//               : 'bg-red-600 hover:bg-red-700 text-white'
//           }`}
//         >
//           Stop
//         </button>
//       </div>

//       {/* Stats - Optional: You can move these here if you want */}
//       <div className="grid grid-cols-3 gap-4 mt-6">
//         <div className="text-center">
//           <p className="text-sm text-gray-600">Comparisons</p>
//           <p className="text-xl font-bold">{comparisons}</p>
//         </div>
//         <div className="text-center">
//           <p className="text-sm text-gray-600">Swaps</p>
//           <p className="text-xl font-bold">{swaps}</p>
//         </div>
//         <div className="text-center">
//           <p className="text-sm text-gray-600">Time</p>
//           {/* <p className="text-xl font-bold">{timeTaken.toFixed(2)}s</p> */}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Controls;