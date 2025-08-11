export function dfs(grid, startNode, endNode) {
  const visitedNodesInOrder = [];
  dfsVisit(startNode, endNode, grid, visitedNodesInOrder);
  return visitedNodesInOrder;
}

function dfsVisit(node, endNode, grid, visited) {
  if (!node || node.isWall || node.isVisited) return false;
  node.isVisited = true;
  visited.push(node);
  if (node === endNode) return true;

  const neighbors = getNeighbors(node, grid);
  for (const neighbor of neighbors) {
    neighbor.previousNode = node;
    if (dfsVisit(neighbor, endNode, grid, visited)) return true;
  }
  return false;
}

function getNeighbors(node, grid) {
  const { row, col } = node;
  const neighbors = [];
  if (row > 0) neighbors.push(grid[row - 1][col]);
  if (row < grid.length - 1) neighbors.push(grid[row + 1][col]);
  if (col > 0) neighbors.push(grid[row][col - 1]);
  if (col < grid[0].length - 1) neighbors.push(grid[row][col + 1]);
  return neighbors.filter(n => !n.isVisited && !n.isWall);
}