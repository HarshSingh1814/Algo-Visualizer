import React, { useCallback, useEffect, useRef, useState } from "react";

// Import algorithms from your folder
import { dijkstra, getNodesInShortestPathOrder as dijkstraShortest } from "../algorithms/pathfinding/dijkstra";
import { astar } from "../algorithms/pathfinding/aStar";
import { bfs } from "../algorithms/pathfinding/bfs";
import { dfs } from "../algorithms/pathfinding/dfs";


const NUM_ROWS = 20;
const NUM_COLS = 40;
const SPEEDS = {
  slow: 80,
  medium: 35,
  fast: 12,
  instant: 0,
};

/* ---------------------------- Component ----------------------------- */
export default function PathfindingVisualizer() {
  /* ---------------------------- State & Refs ------------------------- */
  const [grid, setGrid] = useState([]);
  const [startPos, setStartPos] = useState({ row: 10, col: 5 });
  const [endPos, setEndPos] = useState({ row: 10, col: 35 });
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [dragging, setDragging] = useState(null); // 'start'|'end'|null
  const [algorithm, setAlgorithm] = useState("astar");
  const [speedKey, setSpeedKey] = useState("medium");
  const [isAnimating, setIsAnimating] = useState(false);
  const [stats, setStats] = useState({ visitedNodes: 0, pathLength: 0, timeTaken: 0 });

  // animation control refs
  const timeoutsRef = useRef([]);
  const isMountedRef = useRef(true);
  const isAnimatingRef = useRef(false);

  useEffect(() => {
    isMountedRef.current = true;
    initGrid();
    return () => {
      // cleanup on unmount
      isMountedRef.current = false;
      clearAllTimeouts();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    // keep ref in sync
    isAnimatingRef.current = isAnimating;
  }, [isAnimating]);

  /* ---------------------------- Grid Helpers ------------------------- */
  const createNode = useCallback(
    (row, col) => ({
      row,
      col,
      isStart: row === startPos.row && col === startPos.col,
      isEnd: row === endPos.row && col === endPos.col,
      isWall: false,
      isVisited: false,
      distance: Infinity,
      previousNode: null,
      gScore: Infinity,
      fScore: Infinity,
      heuristic: 0,
    }),
    [startPos, endPos]
  );

  const createGrid = useCallback(() => {
    const newGrid = [];
    for (let r = 0; r < NUM_ROWS; r++) {
      const row = [];
      for (let c = 0; c < NUM_COLS; c++) {
        row.push(createNode(r, c));
      }
      newGrid.push(row);
    }
    return newGrid;
  }, [createNode]);

  const initGrid = useCallback(() => {
    clearAllTimeouts();
    setIsAnimating(false);
    setStats({ visitedNodes: 0, pathLength: 0, timeTaken: 0 });
    setGrid(createGrid());
  }, [createGrid]);

  const clearAllTimeouts = () => {
    timeoutsRef.current.forEach((id) => clearTimeout(id));
    timeoutsRef.current = [];
  };

  const cloneGrid = (g) => g.map((row) => row.map((node) => ({ ...node })));

  /* ---------------------------- Mouse Handlers ---------------------- */
  const handleMouseDown = (row, col) => {
    if (isAnimatingRef.current) return;
    const node = grid[row][col];
    if (!node) return;

    if (node.isStart) {
      setDragging("start");
    } else if (node.isEnd) {
      setDragging("end");
    } else {
      // toggle wall
      setGrid((prev) => toggleWall(prev, row, col));
    }
    setIsMouseDown(true);
  };

  const handleMouseEnter = (row, col) => {
    if (isAnimatingRef.current) return;
    if (!isMouseDown && !dragging) return;

    if (dragging === "start") {
      // move start
      setStartPos({ row, col });
      setGrid((prev) => prev.map((r) => r.map((n) => ({ ...n, isStart: n.row === row && n.col === col }))));
    } else if (dragging === "end") {
      setEndPos({ row, col });
      setGrid((prev) => prev.map((r) => r.map((n) => ({ ...n, isEnd: n.row === row && n.col === col }))));
    } else if (isMouseDown) {
      setGrid((prev) => toggleWall(prev, row, col));
    }
  };

  const handleMouseUp = () => {
    setIsMouseDown(false);
    setDragging(null);
  };

  const toggleWall = (prevGrid, row, col) => {
    // prevent toggling start/end
    const node = prevGrid[row][col];
    if (!node || node.isStart || node.isEnd) return prevGrid;

    const newGrid = cloneGrid(prevGrid);
    newGrid[row][col] = { ...newGrid[row][col], isWall: !newGrid[row][col].isWall };
    return newGrid;
  };

  /* ---------------------------- Maze Generator ---------------------- */
  // Randomized DFS (recursive backtracking) to create a perfect maze on the grid.
  // We carve passages on a grid of odd indices so that walls remain between cells.
  const generateMaze = () => {
    if (isAnimatingRef.current) return;
    const emptyGrid = createGrid();

    // Convert to cell grid where cells are at odd indices (to keep walls)
    // We'll treat nodes with isWall=true as walls.
    // Reset all to walls first:
    for (let r = 0; r < NUM_ROWS; r++) {
      for (let c = 0; c < NUM_COLS; c++) {
        emptyGrid[r][c].isWall = true;
      }
    }

    const inBounds = (r, c) => r >= 0 && r < NUM_ROWS && c >= 0 && c < NUM_COLS;

    // start at a random odd cell
    const startR = Math.floor(Math.random() * Math.floor((NUM_ROWS - 1) / 2)) * 2 + 1;
    const startC = Math.floor(Math.random() * Math.floor((NUM_COLS - 1) / 2)) * 2 + 1;

    const stack = [[startR, startC]];
    emptyGrid[startR][startC].isWall = false;

    while (stack.length) {
      const [r, c] = stack[stack.length - 1];

      // neighbors two steps away (up, down, left, right)
      const neighbors = [
        [r - 2, c],
        [r + 2, c],
        [r, c - 2],
        [r, c + 2],
      ].filter(([nr, nc]) => inBounds(nr, nc) && emptyGrid[nr][nc].isWall);

      if (neighbors.length === 0) {
        stack.pop();
      } else {
        const [nr, nc] = neighbors[Math.floor(Math.random() * neighbors.length)];
        // carve wall between (r,c) and (nr,nc)
        const wr = (r + nr) / 2;
        const wc = (c + nc) / 2;
        emptyGrid[wr][wc].isWall = false;
        emptyGrid[nr][nc].isWall = false;
        stack.push([nr, nc]);
      }
    }

    // ensure start/end are clear
    emptyGrid[startPos.row][startPos.col].isWall = false;
    emptyGrid[endPos.row][endPos.col].isWall = false;

    setGrid(emptyGrid);
  };

  /* ------------------------ Visualization Flow ---------------------- */
  const pickAlgorithmFn = (alg, gridSnapshot, startNode, endNode) => {
    switch (alg) {
      case "dijkstra":
        return dijkstra(gridSnapshot, startNode, endNode);
      case "astar":
        return astar(gridSnapshot, startNode, endNode);
      case "bfs":
        return bfs(gridSnapshot, startNode, endNode);
      case "dfs":
        return dfs(gridSnapshot, startNode, endNode);
      default:
        return [];
    }
  };

  const reconstructPath = (endNode) => {
    const path = [];
    let current = endNode;
    while (current && current.previousNode) {
      path.unshift(current);
      current = current.previousNode;
    }
    // if start is reached and it's marked as start, include it
    if (current && current.previousNode === null && current.isStart) path.unshift(current);
    return path;
  };

  const visualize = async () => {
    if (isAnimatingRef.current) return;
    if (!grid.length) return;

    clearAllTimeouts();
    setIsAnimating(true);
    isAnimatingRef.current = true;
    setStats({ visitedNodes: 0, pathLength: 0, timeTaken: 0 });

    // make working copy of grid so algorithms can mutate nodes (previousNode etc.)
    const workingGrid = cloneGrid(grid);

    const startNode = workingGrid[startPos.row]?.[startPos.col];
    const endNode = workingGrid[endPos.row]?.[endPos.col];
    if (!startNode || !endNode) {
      setIsAnimating(false);
      isAnimatingRef.current = false;
      return;
    }

    // run algorithm (synchronous or returns visited array)
    const startTime = performance.now();
    const visited = pickAlgorithmFn(algorithm, workingGrid, startNode, endNode) || [];
    const endTime = performance.now();

    // shortest path attempt: prefer algorithm-specific helper (dijkstraShortest) for dijkstra if available
    let shortestPath = [];
    if (algorithm === "dijkstra" && typeof dijkstraShortest === "function") {
      try {
        shortestPath = dijkstraShortest(endNode);
      } catch (e) {
        shortestPath = reconstructPath(endNode);
      }
    } else {
      shortestPath = reconstructPath(endNode);
    }

    // animate traversal + path
    await animateTraversal(visited, startTime, endTime);
    await animatePath(shortestPath);

    if (isMountedRef.current) {
      setIsAnimating(false);
      isAnimatingRef.current = false;
      setStats({
        visitedNodes: visited.length,
        pathLength: shortestPath.length,
        timeTaken: (endTime - startTime) / 1000,
      });
    }
  };

  /* -------------------------- Animations ---------------------------- */
  const animateTraversal = (visitedNodes, startTime, endTime) =>
    new Promise((resolve) => {
      const delay = SPEEDS[speedKey];
      if (delay === 0) {
        // instant: apply classes immediately
        visitedNodes.forEach((n) => {
          const el = document.getElementById(`node-${n.row}-${n.col}`);
          if (el) el.classList.add("node-visited");
        });
        resolve();
        return;
      }

      visitedNodes.forEach((node, i) => {
        const id = setTimeout(() => {
          if (!isMountedRef.current) return;
          const el = document.getElementById(`node-${node.row}-${node.col}`);
          if (el) el.classList.add("node-visited");
          // resolve after last
          if (i === visitedNodes.length - 1) resolve();
        }, delay * i);
        timeoutsRef.current.push(id);
      });

      // if no visited nodes, resolve immediately
      if (visitedNodes.length === 0) resolve();
    });

  const animatePath = (path) =>
    new Promise((resolve) => {
      const delay = SPEEDS[speedKey] === 0 ? 0 : Math.max(20, SPEEDS[speedKey] * 1.5);

      if (delay === 0) {
        path.forEach((n) => {
          const el = document.getElementById(`node-${n.row}-${n.col}`);
          if (el) {
            el.classList.remove("node-visited");
            el.classList.add("node-path");
          }
        });
        resolve();
        return;
      }

      path.forEach((node, i) => {
        const id = setTimeout(() => {
          if (!isMountedRef.current) return;
          const el = document.getElementById(`node-${node.row}-${node.col}`);
          if (el) {
            el.classList.remove("node-visited");
            el.classList.add("node-path");
          }
          if (i === path.length - 1) resolve();
        }, delay * i);
        timeoutsRef.current.push(id);
      });

      if (path.length === 0) resolve();
    });

  /* ------------------------- Utility Controls ----------------------- */
  const clearPath = () => {
    if (isAnimatingRef.current) return;
    clearAllTimeouts();
    setGrid((prev) =>
      prev.map((row) =>
        row.map((n) => ({
          ...n,
          isVisited: false,
          previousNode: null,
        }))
      )
    );

    // also remove classes from DOM nodes (clean visual state)
    for (let r = 0; r < NUM_ROWS; r++) {
      for (let c = 0; c < NUM_COLS; c++) {
        const el = document.getElementById(`node-${r}-${c}`);
        if (el) {
          el.classList.remove("node-visited", "node-path");
        }
      }
    }

    setStats({ visitedNodes: 0, pathLength: 0, timeTaken: 0 });
  };

  const resetGridFull = () => {
    if (isAnimatingRef.current) return;
    clearAllTimeouts();
    setStartPos({ row: Math.floor(NUM_ROWS / 2), col: 5 });
    setEndPos({ row: Math.floor(NUM_ROWS / 2), col: NUM_COLS - 6 });
    setGrid(createGrid());
    setStats({ visitedNodes: 0, pathLength: 0, timeTaken: 0 });
  };

  /* -------------------------- Node classes -------------------------- */
  // Tailwind + helper classes. You can customize in CSS for .node-visited and .node-path
  const getNodeClassName = (node) => {
    let className = "node w-6 h-6 border border-gray-100 transition-colors duration-150";
    if (node.isStart) className += " node-start bg-green-500";
    else if (node.isEnd) className += " node-end bg-red-500";
    else if (node.isWall) className += " node-wall bg-gray-800";
    else className += " node-empty bg-white";
    return className;
  };

  /* -------------------------- Render UI ----------------------------- */
  return (
    <div className="max-w-7xl mx-auto p-4">
      <header className="mb-6">
        <h1 className="text-3xl font-semibold text-gray-900">Pathfinding Visualizer</h1>
        <p className="text-sm text-gray-600">Interactive visualizer — draw walls, move start/end, and compare algorithms.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Controls */}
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

        {/* Grid */}
        <main className="lg:col-span-3">
          <div className="bg-white p-4 rounded-lg shadow">
            <div
              className="grid gap-px bg-gray-200 select-none"
              style={{ gridTemplateColumns: `repeat(${NUM_COLS}, minmax(0, 1fr))` }}
              onMouseLeave={handleMouseUp}
            >
              {grid.map((row, rIdx) =>
                row.map((node, cIdx) => (
                  <div
                    id={`node-${node.row}-${node.col}`}
                    key={`${node.row}-${node.col}`}
                    className={getNodeClassName(node)}
                    onMouseDown={() => handleMouseDown(node.row, node.col)}
                    onMouseEnter={() => handleMouseEnter(node.row, node.col)}
                    onMouseUp={handleMouseUp}
                    // touch support (basic)
                    onTouchStart={() => handleMouseDown(node.row, node.col)}
                    onTouchMove={(e) => {
                      const touch = e.touches[0];
                      // touch-to-grid mapping can be improved; skipping for simplicity
                    }}
                    role="button"
                    aria-label={`node-${node.row}-${node.col}`}
                  />
                ))
              )}
            </div>
          </div>
        </main>
      </div>

      {/* Instructions */}
      <section className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h2 className="text-lg font-semibold text-gray-800 mb-2">Instructions</h2>
        <ul className="list-disc pl-5 text-gray-700 space-y-1">
          <li>Click and drag to draw walls. Click again to remove.</li>
          <li>Drag the start (green) or end (red) nodes to move them.</li>
          <li>Select algorithm & speed, then click Visualize.</li>
          <li>Generate Maze creates a perfect maze (randomized DFS).</li>
        </ul>
      </section>

      {/* Minimal styles for visited/path - you can move to CSS file */}
      <style>{`
        .node-visited { background-color: rgba(59,130,246,0.6) !important; } /* blue-500 */
        .node-path { background-color: rgba(234,88,12,0.85) !important; } /* orange */
        .node-wall { background-color: #1f2937 !important; } /* gray-800 */
      `}</style>
    </div>
  );
}