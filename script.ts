enum Direction { N, E, S, W }

interface Position {
    x: number;
    y: number;
}

class Grid {
    size: number;
    obstacles: Position[] = [];
    sample: Position = { x: 9, y: 9 };

    constructor(size: number) {
        this.size = size;
    }

    isObstacle(pos: Position) {
        return this.obstacles.some(o => o.x === pos.x && o.y === pos.y);
    }

    isInside(pos: Position) {
        return pos.x >= 0 && pos.x < this.size && pos.y >= 0 && pos.y < this.size;
    }
}

class Rover {
    pos: Position;
    dir: Direction;
    grid: Grid;

    constructor(grid: Grid) {
        this.grid = grid;
        this.pos = { x: 0, y: 0 };
        this.dir = Direction.N;
    }

    move() {
        const dx = [-1, 0, 1, 0];
        const dy = [0, 1, 0, -1];
        const next: Position = { x: this.pos.x + dx[this.dir], y: this.pos.y + dy[this.dir] };

        if (this.grid.isInside(next) && !this.grid.isObstacle(next)) {
            this.pos = next;
            updateGrid();
        } else {
            updateStatus(`Move blocked at (${next.x}, ${next.y})`);
        }
    }

    turnLeft() {
        this.dir = (this.dir + 3) % 4;
        updateGrid();
    }

    turnRight() {
        this.dir = (this.dir + 1) % 4;
        updateGrid();
    }

    statusReport() {
        const dirStr = ["N","E","S","W"][this.dir];
        updateStatus(`Rover is at (${this.pos.x}, ${this.pos.y}) facing ${dirStr}`);
    }

    reset() {
        this.pos = { x: 0, y: 0 };
        this.dir = Direction.N;
        updateGrid();
        this.statusReport();
    }
}

// --- Setup ---
const grid = new Grid(10);
grid.obstacles = [{x:2,y:2},{x:3,y:5}];

const rover = new Rover(grid);

const gridDiv = document.getElementById('grid')!;
const statusP = document.getElementById('status')!;

// Create grid cells
for (let i=0;i<grid.size*grid.size;i++) {
    const cell = document.createElement('div');
    cell.classList.add('cell','empty');
    gridDiv.appendChild(cell);
}

function updateGrid() {
    const cells = gridDiv.children;
    for (let i=0;i<cells.length;i++) {
        const cell = cells[i] as HTMLElement;
        const x = Math.floor(i / grid.size);
        const y = i % grid.size;

        cell.className = 'cell empty';

        if (grid.obstacles.some(o=>o.x===x && o.y===y)) cell.classList.add('obstacle');
        else if (rover.pos.x===x && rover.pos.y===y) cell.classList.add('rover');
        else if (grid.sample.x===x && grid.sample.y===y) cell.classList.add('sample');
    }
}

function updateStatus(msg: string) {
    statusP.textContent = msg;
}

function sendCommand(cmd: string) {
    if (cmd==='M') rover.move();
    else if (cmd==='L') rover.turnLeft();
    else if (cmd==='R') rover.turnRight();
    rover.statusReport();
}

function resetRover() {
    rover.reset();
}

updateGrid();
rover.statusReport();
