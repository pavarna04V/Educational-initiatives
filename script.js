var Direction;
(function (Direction) {
    Direction[Direction["N"] = 0] = "N";
    Direction[Direction["E"] = 1] = "E";
    Direction[Direction["S"] = 2] = "S";
    Direction[Direction["W"] = 3] = "W";
})(Direction || (Direction = {}));
var Grid = /** @class */ (function () {
    function Grid(size) {
        this.obstacles = [];
        this.sample = { x: 9, y: 9 };
        this.size = size;
    }
    Grid.prototype.isObstacle = function (pos) {
        return this.obstacles.some(function (o) { return o.x === pos.x && o.y === pos.y; });
    };
    Grid.prototype.isInside = function (pos) {
        return pos.x >= 0 && pos.x < this.size && pos.y >= 0 && pos.y < this.size;
    };
    return Grid;
}());
var Rover = /** @class */ (function () {
    function Rover(grid) {
        this.grid = grid;
        this.pos = { x: 0, y: 0 };
        this.dir = Direction.N;
    }
    Rover.prototype.move = function () {
        var dx = [-1, 0, 1, 0];
        var dy = [0, 1, 0, -1];
        var next = { x: this.pos.x + dx[this.dir], y: this.pos.y + dy[this.dir] };
        if (this.grid.isInside(next) && !this.grid.isObstacle(next)) {
            this.pos = next;
            updateGrid();
        }
        else {
            updateStatus("Move blocked at (".concat(next.x, ", ").concat(next.y, ")"));
        }
    };
    Rover.prototype.turnLeft = function () {
        this.dir = (this.dir + 3) % 4;
        updateGrid();
    };
    Rover.prototype.turnRight = function () {
        this.dir = (this.dir + 1) % 4;
        updateGrid();
    };
    Rover.prototype.statusReport = function () {
        var dirStr = ["N", "E", "S", "W"][this.dir];
        updateStatus("Rover is at (".concat(this.pos.x, ", ").concat(this.pos.y, ") facing ").concat(dirStr));
    };
    Rover.prototype.reset = function () {
        this.pos = { x: 0, y: 0 };
        this.dir = Direction.N;
        updateGrid();
        this.statusReport();
    };
    return Rover;
}());
// --- Setup ---
var grid = new Grid(10);
grid.obstacles = [{ x: 2, y: 2 }, { x: 3, y: 5 }];
var rover = new Rover(grid);
var gridDiv = document.getElementById('grid');
var statusP = document.getElementById('status');
// Create grid cells
for (var i = 0; i < grid.size * grid.size; i++) {
    var cell = document.createElement('div');
    cell.classList.add('cell', 'empty');
    gridDiv.appendChild(cell);
}
function updateGrid() {
    var cells = gridDiv.children;
    var _loop_1 = function (i) {
        var cell = cells[i];
        var x = Math.floor(i / grid.size);
        var y = i % grid.size;
        cell.className = 'cell empty';
        if (grid.obstacles.some(function (o) { return o.x === x && o.y === y; }))
            cell.classList.add('obstacle');
        else if (rover.pos.x === x && rover.pos.y === y)
            cell.classList.add('rover');
        else if (grid.sample.x === x && grid.sample.y === y)
            cell.classList.add('sample');
    };
    for (var i = 0; i < cells.length; i++) {
        _loop_1(i);
    }
}
function updateStatus(msg) {
    statusP.textContent = msg;
}
function sendCommand(cmd) {
    if (cmd === 'M')
        rover.move();
    else if (cmd === 'L')
        rover.turnLeft();
    else if (cmd === 'R')
        rover.turnRight();
    rover.statusReport();
}
function resetRover() {
    rover.reset();
}
updateGrid();
rover.statusReport();
