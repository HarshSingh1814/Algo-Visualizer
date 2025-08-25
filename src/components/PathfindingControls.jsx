import React from 'react';

const PathfindingControls = ({
  algorithm,
  setAlgorithm,
  speedKey,
  setSpeedKey,
  isAnimating,
  visualize,
  clearPath,
  resetGridFull,
  generateMaze,
  stats,
}) => {
  return (
    <aside className="lg:col-span-1 bg-white p-4 rounded-lg shadow">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Algorithm</label>
          <select
            className="w-full p-2 border rounded-md"
            value={algorithm}
            onChange={(e) => setAlgorithm(e.target.value)}
            disabled={isAnimating}
          >
            <option value="astar">A* Search</option>
            <option value="dijkstra">Dijkstra's</option>
            <option value="bfs">Breadth-First Search</option>
            <option value="dfs">Depth-First Search</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Speed</label>
          <select
            className="w-full p-2 border rounded-md"
            value={speedKey}
            onChange={(e) => setSpeedKey(e.target.value)}
            disabled={isAnimating}
          >
            <option value="slow">Slow</option>
            <option value="medium">Medium</option>
            <option value="fast">Fast</option>
            <option value="instant">Instant</option>
          </select>
        </div>

        <div className="grid grid-cols-1 gap-2">
          <button
            onClick={visualize}
            className={`px-3 py-2 rounded-md text-white font-medium ${isAnimating ? "bg-gray-300 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"}`}
            disabled={isAnimating}
          >
            Visualize
          </button>
          <button
            onClick={clearPath}
            className={`px-3 py-2 rounded-md text-white font-medium ${isAnimating ? "bg-gray-300 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"}`}
            disabled={isAnimating}
          >
            Clear Path
          </button>

          <button
            onClick={resetGridFull}
            className={`px-3 py-2 rounded-md text-white font-medium ${isAnimating ? "bg-gray-300 cursor-not-allowed" : "bg-yellow-600 hover:bg-yellow-700"}`}
            disabled={isAnimating}
          >
            Reset Grid
          </button>
          <button
            onClick={generateMaze}
            className={`px-3 py-2 rounded-md text-white font-medium ${isAnimating ? "bg-gray-300 cursor-not-allowed" : "bg-purple-600 hover:bg-purple-700"}`}
            disabled={isAnimating}
          >
            Generate Maze
          </button>
        </div>

        <div className="bg-gray-50 p-3 rounded-md">
          <h3 className="text-sm font-medium text-gray-700 mb-2">Statistics</h3>
          <div className="text-sm text-gray-700 space-y-1">
            <div className="flex justify-between"><span>Visited</span><strong>{stats.visitedNodes}</strong></div>
            <div className="flex justify-between"><span>Path Length</span><strong>{stats.pathLength}</strong></div>
            <div className="flex justify-between"><span>Time</span><strong>{stats.timeTaken.toFixed(2)}s</strong></div>
          </div>
        </div>
        <div className="text-xs text-gray-500">
          Tip: Drag the green (start) or red (end) nodes to reposition them. Click+drag to draw walls.
        </div>
      </div>
    </aside>
  );
};

export default PathfindingControls;
