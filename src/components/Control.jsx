// import React from 'react';

// export default function Controls({
//   algorithm,
//   setAlgorithm,
//   size,
//   setSize,
//   speed,
//   setSpeed,
//   onGenerate,
//   onSort,
//   disabled
// }) {
//   return (
//     <div className="flex flex-col md:flex-row items-center gap-4">
//       {/*  */}

//       <label>
//         Size:
//         <input
//         type="number"h
//         value={size}
//         onChange={(e) => setSize(Number(e.target.value))}
//         min={5}
//         max={100}
//         className="border px-2 py-1 w-20"
//         disabled={disabled}
//       />
//       </label>

//       <label>
//         Speed:
//         <input
//           type="range"
//           min="1"
//           max="100"
//           value={speed}
//           onChange={(e) => setSpeed(Number(e.target.value))}
//           disabled={disabled}
//           className="mx-2"
//         />
//       </label>

//       <button
//         className="bg-gray-200 px-4 py-1 rounded"
//         onClick={onGenerate}
//         disabled={disabled}
//       >
//         Generate
//       </button>
//       <button
//         className="bg-blue-600 text-white px-4 py-1 rounded"
//         onClick={onSort}
//         disabled={disabled}
//       >
//         Sort
//       </button>
//     </div>
//   );
// }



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