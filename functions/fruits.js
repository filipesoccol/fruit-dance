"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FruitGrid = exports.Node = exports.GetFruitRGBColor = exports.GetFruitPoints = exports.GetFruitColor = exports.GetFruitName = exports.GetFruitByIndex = exports.FruitPoints = exports.FruitColors = exports.FruitsQuant = exports.FruitsNextLevel = exports.FruitRGBColors = exports.Fruits = void 0;
var seedrandom = require('seedrandom');
var Fruits;
(function (Fruits) {
    Fruits["pear"] = "\uD83C\uDF50";
    Fruits["melon"] = "\uD83C\uDF48";
    Fruits["greenapple"] = "\uD83C\uDF4F";
    Fruits["kiwi"] = "\uD83E\uDD5D";
    Fruits["avocado"] = "\uD83E\uDD51";
    Fruits["cherry"] = "\uD83C\uDF52";
    Fruits["strawberry"] = "\uD83C\uDF53";
    Fruits["apple"] = "\uD83C\uDF4E";
    Fruits["watermelon"] = "\uD83C\uDF49";
    Fruits["pineapple"] = "\uD83C\uDF4D";
    Fruits["banana"] = "\uD83C\uDF4C";
    Fruits["lime"] = "\uD83C\uDF4B";
    Fruits["peach"] = "\uD83C\uDF51";
    Fruits["orange"] = "\uD83C\uDF4A";
    Fruits["mango"] = "\uD83E\uDD6D";
    Fruits["locked"] = "\uD83E\uDD65";
    Fruits["empty"] = "";
})(Fruits || (exports.Fruits = Fruits = {}));
var FruitRGBColors;
(function (FruitRGBColors) {
    FruitRGBColors["green"] = "#6bc200";
    FruitRGBColors["red"] = "#ff3842";
    FruitRGBColors["yellow"] = "#f5c400";
    FruitRGBColors["orange"] = "#fe7e2f";
    FruitRGBColors["white"] = "#ffffff";
    FruitRGBColors["empty"] = "#00000000";
})(FruitRGBColors || (exports.FruitRGBColors = FruitRGBColors = {}));
exports.FruitsNextLevel = [5, 9, 12, 14, 15, 0, 0];
exports.FruitsQuant = [5, 4, 3, 2, 1, 0, 0];
exports.FruitColors = [0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 3, 3, 4, 5, 5];
exports.FruitPoints = [1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 8, 8, 16, 100, 0];
var GetFruitByIndex = function (index) {
    return Object.values(Fruits)[index];
};
exports.GetFruitByIndex = GetFruitByIndex;
var GetFruitName = function (index) {
    return Object.keys(Fruits)[index];
};
exports.GetFruitName = GetFruitName;
var GetFruitColor = function (index) {
    return exports.FruitColors[index];
};
exports.GetFruitColor = GetFruitColor;
var GetFruitPoints = function (index) {
    return exports.FruitPoints[index];
};
exports.GetFruitPoints = GetFruitPoints;
var GetFruitRGBColor = function (index) {
    return Object.values(FruitRGBColors)[(0, exports.GetFruitColor)(index)];
};
exports.GetFruitRGBColor = GetFruitRGBColor;
var Node = /** @class */ (function () {
    function Node(i, v) {
        this.id = i;
        this.value = v;
    }
    Node.prototype.getName = function () {
        return Object.values(Fruits)[this.value];
    };
    Node.prototype.getColor = function () {
        return (0, exports.GetFruitColor)(this.value);
    };
    Node.prototype.getRGBColor = function () {
        return (0, exports.GetFruitRGBColor)(this.value);
    };
    Node.prototype.getFruitNameColor = function () {
        return (0, exports.GetFruitColor)(this.value);
    };
    return Node;
}());
exports.Node = Node;
var FruitGrid = /** @class */ (function () {
    function FruitGrid(seed) {
        var _this = this;
        this.nextId = 0;
        this.gridSize = 6;
        this.animations = [];
        this.regrow = false;
        this.damage = false;
        this.lives = 6;
        this.points = 0;
        var currentDate = new Date();
        if (seed) {
            this.seed = seed;
            this.rng = seedrandom(seed);
        }
        else {
            var truncatedDate = currentDate.toLocaleDateString();
            this.seed = truncatedDate;
            this.rng = seedrandom(this.seed);
        }
        this.grid = new Array(this.gridSize * this.gridSize)
            .fill(0)
            .map(function (v, idx) {
            return new Node(idx, Math.floor(_this.rng() * 12));
        });
        this.moves = [];
        this.nextId = 36;
    }
    // Restart game to the beggining with same seed
    FruitGrid.prototype.restart = function () {
        var _this = this;
        this.rng = seedrandom(this.seed);
        this.grid = new Array(this.gridSize * this.gridSize)
            .fill(0)
            .map(function (v, idx) {
            return new Node(idx, Math.floor(_this.rng() * 12));
        });
        this.nextId = 36;
        this.lives = 6;
        this.points = 0;
        this.moves = [];
        return {
            grid: this.toArray(),
            lives: this.lives,
            points: this.points
        };
    };
    // Reset game to the beggining
    FruitGrid.prototype.reset = function (grid) {
        this.regrow = false;
        this.damage = false;
        this.lives = 6;
        this.points = 0;
        this.moves = [];
        this.rng = seedrandom(this.seed);
        this.grid = grid.map(function (v, idx) {
            return new Node(idx, v);
        });
    };
    // Direction:
    // 0 - Up
    // 1 - Down
    // 2 - Left
    // 3 - Right
    // Position: 0 - 5
    FruitGrid.prototype.copyLine = function (direction, position) {
        var s = {
            indexes: [],
            values: [],
            grow: 0,
            mult: 0
        };
        switch (direction) {
            case 0: // Up
                for (var i = 0; i < this.gridSize; i++) {
                    s.indexes.push(i * this.gridSize + position);
                    s.values.push(this.grid[i * this.gridSize + position]);
                }
                break;
            case 1: // Down
                for (var i = this.gridSize - 1; i >= 0; i--) {
                    s.indexes.push(i * this.gridSize + position);
                    s.values.push(this.grid[i * this.gridSize + position]);
                }
                break;
            case 2: // Left
                for (var i = 0; i < this.gridSize; i++) {
                    s.indexes.push(i + this.gridSize * position);
                    s.values.push(this.grid[i + this.gridSize * position]);
                }
                break;
            case 3: // Right
                for (var i = this.gridSize - 1; i >= 0; i--) {
                    s.indexes.push(i + this.gridSize * position);
                    s.values.push(this.grid[i + this.gridSize * position]);
                }
                break;
        }
        return s;
    };
    // Join fruits in a slice and calculate growth and multiplication
    FruitGrid.prototype.consumeSlice = function (s) {
        // Consumed
        var c = {
            indexes: __spreadArray([], s.indexes, true),
            values: [],
            grow: 0,
            mult: 0
        };
        // Sort empty spaces to start
        c.values = s.values.sort(function (a, b) { return Math.max(a.value, 15) - Math.max(b.value, 15); });
        // orig = Origin
        // targ = Target
        // grow = How much fruits to gros on this iteration
        // mult = Multiplier for this iteration
        var orig = 0;
        do {
            if (c.values[orig].value < 15) {
                // if (c.values[orig].value === c.values[orig + 1].value) c.mult++
                if (c.values[orig].getColor() === c.values[orig + 1].getColor()) {
                    if (c.values[orig].value === 14) {
                        // When merged a mango, regrow all grid
                        this.regrow = true;
                        c.values[orig].value = 15;
                        c.values[orig + 1].value = 16;
                    }
                    else {
                        // Sum points
                        this.points += (0, exports.GetFruitPoints)(c.values[orig].value) + (0, exports.GetFruitPoints)(c.values[orig + 1].value);
                        // Grab a random fruit from next color and set to origin
                        c.values[orig].value = exports.FruitsNextLevel[c.values[orig].getColor()]
                            + Math.floor(this.rng() * (exports.FruitsQuant[c.values[orig].getColor()] - 1));
                        this.animations.push({ name: 'blink', position: c.indexes[orig], value: (0, exports.GetFruitByIndex)(c.values[orig].value) });
                    }
                    // Remove target slot 
                    c.values.splice(orig + 1, 1);
                    // Fill remaining slots with empty spaces
                    c.values.push(new Node(this.nextId, 16));
                    this.damage = false;
                    this.nextId++;
                    c.grow++;
                    orig++;
                }
                else {
                    orig++;
                }
            }
            else {
                orig++;
            }
        } while (orig < this.gridSize - 1);
        var emptySlots = c.values.reduce(function (a, b) { return a + (b.value == 16 ? 1 : 0); }, 0);
        c.grow = Math.min(emptySlots, Math.max(0, c.grow - 1));
        return c;
    };
    // Grow some amount of fruits back
    FruitGrid.prototype.growSlice = function (s) {
        var g = {
            indexes: __spreadArray([], s.indexes, true),
            values: __spreadArray([], s.values, true),
            grow: s.grow,
            mult: s.mult,
        };
        while (g.grow > 0) {
            g.values[this.gridSize - g.grow].id = this.nextId;
            g.values[this.gridSize - g.grow].value = Math.floor(this.rng() * (6 + g.mult));
            g.grow--;
            this.nextId++;
            this.animations.unshift({ name: 'grow', position: g.indexes[this.gridSize - g.grow], value: '' });
        }
        return g;
    };
    // Glue the result slice back to grid
    FruitGrid.prototype.glueSlice = function (s) {
        for (var i = 0; i < this.gridSize; i++) {
            this.grid[s.indexes[i]] = s.values[i];
        }
    };
    // Count points contained in a slice
    FruitGrid.prototype.countPoints = function (s) {
        return s.values.reduce(function (acc, v) { return acc + (0, exports.GetFruitPoints)(v.value); }, 0);
    };
    FruitGrid.prototype.toArray = function () {
        return this.grid.map(function (n) {
            return [n.id, n.value];
        });
    };
    // Direction:
    // 0 - Up
    // 1 - Down
    // 2 - Left
    // 3 - Right
    FruitGrid.prototype.endTurn = function (direction) {
        if (this.lives == 0) {
            // There is no lifes left
            return {
                grid: this.toArray(),
                animations: this.animations.splice(0)
            };
        }
        // Set damage to true in case it doesn't change
        this.damage = true;
        this.moves.push(direction);
        for (var row = 0; row < this.gridSize; row++) {
            var s = this.copyLine(direction, row);
            s = this.consumeSlice(s);
            s = this.growSlice(s);
            this.glueSlice(s);
        }
        if (this.regrow) {
            for (var row = 0; row < this.gridSize; row++) {
                var s = this.copyLine(direction, row);
                // Sum one grow for each empty space on slice
                s.grow = s.values.reduce(function (a, c) { return a + (c.value == 16 ? 1 : 0); }, 0);
                s = this.growSlice(s);
                this.glueSlice(s);
            }
        }
        this.regrow = false;
        if (this.damage)
            this.lives = Math.max(0, this.lives - 1);
        return {
            grid: this.toArray(),
            animations: this.animations.splice(0)
        };
    };
    // Finalize count points, return grid and animation for the remaining elements
    FruitGrid.prototype.endHarvest = function () {
        var points = 0;
        for (var row = 0; row < this.gridSize; row++) {
            var s = this.copyLine(2, row);
            points += this.countPoints(s);
        }
        points += this.points;
        var grid = this.grid.map(function (e) { return e.value; });
        var animations = grid.map(function (e, idx) { return { name: 'blink', position: idx, value: (0, exports.GetFruitByIndex)(e) }; }).filter(function (e) { return e.value != ''; });
        return {
            grid: grid,
            animations: animations,
            points: points,
            moves: this.moves
        };
    };
    return FruitGrid;
}());
exports.FruitGrid = FruitGrid;
