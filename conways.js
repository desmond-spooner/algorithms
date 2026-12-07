// the grid: 1 is an alive cell, 0 is a dead cell
const grid = [
  [0, 1, 0],
  [0, 1, 0],
  [0, 1, 0]
]

const row = 1
const col = 1

// a running total of how many neighbours are alive, starting at 0
let aliveNeighbours = 0

// these two loops visit the cells in the square around my chosen cell, dead or alive,
// and skip the chosen cell itself because a cell can't count as its own neighbour
for (let r = row - 1; r <= row + 1; r++) {
  for (let c = col - 1; c <= col + 1; c++) {
    const isSelf = r === row && c === col
    // isOnGrid checks the cell is really on the grid, so we don't try to add something
    // that isn't there at the edge, which gave NaN earlier
    const isOnGrid = r >= 0 && r < grid.length && c >= 0 && c < grid[0].length

    if (!isSelf && isOnGrid) {
      aliveNeighbours = aliveNeighbours + grid[r][c]
    }
  }
}

console.log('Alive neighbours:', aliveNeighbours)
const isAlive = grid[row][col] === 1
let nextState = 0

// the two rules decide the cell's next state (1 = alive, 0 = dead):
// rule 1: an alive cell stays alive if it has 2 or 3 alive neighbours
// rule 2: a dead cell becomes alive if it has exactly 3 alive neighbours
if (isAlive) {
  // rule 1: stays alive if aliveNeighbours is 2 or 3
  if (aliveNeighbours === 2 || aliveNeighbours === 3) {
    nextState = 1
  }
} else {
  // rule 2: becomes alive if aliveNeighbours is exactly 3
  if (aliveNeighbours === 3) {
    nextState = 1
  }
}
console.log('Next state:', nextState)