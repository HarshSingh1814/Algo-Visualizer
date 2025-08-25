import React from 'react';

const Controls = ({
  arraySize,
  setArraySize,
  algorithm,
  setAlgorithm,
  algorithms,
  sorting,
  speed,
  setSpeed,
  colorTheme,
  setColorTheme,
  themes,
  resetArray,
  startSorting,
  stopSorting,
  pauseSorting,
  resumeSorting,
  isPaused,
}) => {
  return (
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
            {Object.keys(algorithms).map((algo) => (
                  <option key={algo} value={algo}>
                    {algo.charAt(0).toUpperCase() + algo.slice(1)}
                  </option>
                ))}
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
        {sorting && !isPaused && (
          <button
            onClick={pauseSorting}
            className="px-4 py-2 rounded-md font-medium bg-yellow-500 hover:bg-yellow-600 text-white"
          >
            Pause
          </button>
        )}
        {sorting && isPaused && (
          <button
            onClick={resumeSorting}
            className="px-4 py-2 rounded-md font-medium bg-blue-500 hover:bg-blue-600 text-white"
          >
            Resume
          </button>
        )}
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
  );
};

export default Controls;