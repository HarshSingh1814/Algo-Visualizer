import React, { useState, useEffect } from 'react';
import { dijkstra, getNodesInShortestPathOrder } from '../algorithms/pathfinding/dijkstra';
import { bfs } from '../algorithms/pathfinding/bfs';
import { dfs } from '../algorithms/pathfinding/dfs';
import { astar } from '../algorithms/pathfinding/astar';

const NUM_ROWS = 20;
const NUM_COLS = 40;

export default function PathfindingVisualizer() {
  const [grid, setGrid] = useState([]);
  const [mouseIsPressed, setMouseIsPressed] = useState(false);
  const [startNode] = useState({ row: 10, col: 5 });
  const [endNode] = useState({ row: 10, col: 35 });
  const [algorithm, setAlgorithm] = useState('dijkstra');

  useEffect(() => {
    setGrid(createGrid());
  }, []);

  const createGrid = () => {
    const rows = [];
    for (let row = 0; row < NUM_ROWS; row++) {
      const currentRow = [];
      for (let col = 0; col < NUM_COLS; col++) {
        currentRow.push(createNode(row, col));
      }
      rows.push(currentRow);
    }
    return rows;
  };

  const createNode = (row, col) => ({
    row,
    col,
    isStart: row === startNode.row && col === startNode.col,
    isEnd: row === endNode.row && col === endNode.col,
    distance: Infinity,
    isVisited: false,
    isWall: false,
    previousNode: null,
    heuristic: 0, // for A*
  });

  const toggleWall = (grid, row, col) => {
    const newGrid = grid.slice();
    const node = newGrid[row][col];
    const newNode = { ...node, isWall: !node.isWall };
    newGrid[row][col] = newNode;
    return newGrid;
  };

  const handleMouseDown = (row, col) => {
    setGrid(toggleWall(grid, row, col));
    setMouseIsPressed(true);
  };

  const handleMouseEnter = (row, col) => {
    if (!mouseIsPressed) return;
    setGrid(toggleWall(grid, row, col));
  };

  const handleMouseUp = () => setMouseIsPressed(false);

  const resetGridClasses = () => {
    for (let row of grid) {
      for (let node of row) {
        const el = document.getElementById(`node-${node.row}-${node.col}`);
        if (!el) continue;
        el.classList.remove('bg-blue-300', 'bg-yellow-400');
      }
    }
  };

  const visualize = () => {
    resetGridClasses();
    const newGrid = grid.map(row => row.map(node => ({ ...node })));
    const start = newGrid[startNode.row][startNode.col];
    const end = newGrid[endNode.row][endNode.col];

    let visitedNodes = [];
    let shortestPath = [];

    switch (algorithm) {
      case 'dijkstra':
        visitedNodes = dijkstra(newGrid, start, end);
        shortestPath = getNodesInShortestPathOrder(end);
        break;
      case 'bfs':
        visitedNodes = bfs(newGrid, start, end);
        shortestPath = getNodesInShortestPathOrder(end);
        break;
      case 'dfs':
        visitedNodes = dfs(newGrid, start, end);
        shortestPath = getNodesInShortestPathOrder(end);
        break;
      case 'astar':
        visitedNodes = astar(newGrid, start, end);
        shortestPath = getNodesInShortestPathOrder(end);
        break;
      default:
        return;
    }

    animateTraversal(visitedNodes, shortestPath);
  };

  const animateTraversal = (visitedNodes, path) => {
    for (let i = 0; i <= visitedNodes.length; i++) {
      if (i === visitedNodes.length) {
        setTimeout(() => animatePath(path), 10 * i);
        return;
      }
      setTimeout(() => {
        const node = visitedNodes[i];
        document.getElementById(`node-${node.row}-${node.col}`).classList.add('bg-blue-300');
      }, 10 * i);
    }
  };

  const animatePath = (path) => {
    for (let i = 0; i < path.length; i++) {
      setTimeout(() => {
        const node = path[i];
        const el = document.getElementById(`node-${node.row}-${node.col}`);
        if (el) {
          el.classList.remove('bg-blue-300');
          el.classList.add('bg-yellow-400');
        }
      }, 30 * i);
    }
  };

  return (
    <section className="bg-white shadow rounded p-4">
      <h2 className="text-xl font-semibold mb-4">Pathfinding Visualizer</h2>

      <div className="mb-4 flex gap-4 items-center">
        <select
          value={algorithm}
          onChange={(e) => setAlgorithm(e.target.value)}
          className="border px-3 py-1 rounded"
        >
          <option value="dijkstra">Dijkstra</option>
          <option value="bfs">Breadth First Search (BFS)</option>
          <option value="dfs">Depth First Search (DFS)</option>
          <option value="astar">A* Algorithm</option>
        </select>

        <button
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          onClick={visualize}
        >
          Visualize
        </button>
      </div>

      <div className="grid grid-cols-40 gap-[1px]">
        {grid.map((row, rowIdx) =>
          row.map((node, colIdx) => {
            const { isStart, isEnd, isWall } = node;
            const baseClass = 'w-5 h-5 border border-gray-300';
            const nodeClass = isStart
              ? 'bg-green-500'
              : isEnd
              ? 'bg-red-500'
              : isWall
              ? 'bg-black'
              : 'bg-white';
            return (
              <div
                id={`node-${node.row}-${node.col}`}
                key={`${node.row}-${node.col}`}
                className={`${baseClass} ${nodeClass}`}
                onMouseDown={() => handleMouseDown(node.row, node.col)}
                onMouseEnter={() => handleMouseEnter(node.row, node.col)}
                onMouseUp={handleMouseUp}
              ></div>
            );
          })
        )}
      </div>
    </section>
  );
}
