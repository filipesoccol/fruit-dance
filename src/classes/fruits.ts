const seedrandom = require('seedrandom');

export enum Fruits {
    pear = '🍐',        // 0
    melon = '🍈',       // 1
    greenapple = '🍏',  // 2
    kiwi = '🥝',        // 3
    avocado = '🥑',     // 4
    cherry = '🍒',      // 5
    strawberry = '🍓',  // 6
    apple = '🍎',       // 7
    watermelon = '🍉',  // 8
    pineapple = '🍍',   // 9
    banana = '🍌',      // 10
    lime = '🍋',        // 11
    peach = '🍑',       // 12
    orange = '🍊',      // 13
    mango = '🥭',       // 14
    locked = '🥥',      // 15
    empty = '',         // 16
}

export enum FruitRGBColors {
    green = '#6bc200',
    red = '#ff3842',
    yellow = '#f5c400',
    orange = '#fe7e2f',
    white = '#ffffff',
    empty = '#00000000'
}

export const FruitsNextLevel: number[] = [5, 9, 12, 14, 15, 0, 0]
export const FruitsQuant: number[] = [5, 4, 3, 2, 1, 0, 0]
export const FruitColors: number[] = [0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 3, 3, 4, 5, 5];
export const FruitPoints: number[] = [1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 8, 8, 16, 100, 0];

export const GetFruitByIndex = (index: number) => {
    return Object.values(Fruits)[index]
}

export const GetFruitName = (index: number) => {
    return Object.keys(Fruits)[index]
}

export const GetFruitColor = (index: number) => {
    return FruitColors[index]
}

export const GetFruitPoints = (index: number) => {
    return FruitPoints[index]
}

export const GetFruitRGBColor = (index: number) => {
    return Object.values(FruitRGBColors)[GetFruitColor(index)]
}

export class Node {
    public id: number
    public value: number

    constructor(i: number, v: number) {
        this.id = i;
        this.value = v;
    }

    getName() {
        return Object.values(Fruits)[this.value]
    }

    getColor() {
        return GetFruitColor(this.value)
    }

    getRGBColor() {
        return GetFruitRGBColor(this.value)
    }

    getFruitNameColor() {
        return GetFruitColor(this.value)
    }
}

interface Slice {
    indexes: number[]
    values: Node[]
    grow: number
    mult: number
}

export interface AnimationStructure {
    name: string,
    position: number,
    value: string
}

export interface EndTurnReturn {
    grid: number[][],
    animations: AnimationStructure[]
}

export interface EndHarvestReturn {
    grid: number[],
    animations: AnimationStructure[],
    points: number
    moves: number[]
}

export class FruitGrid {

    private rng;
    public seed;

    private nextId: number = 0
    private gridSize: number = 6;
    public grid: Node[];
    public animations: AnimationStructure[] = [];
    public moves: number[];

    public regrow: boolean = false;
    public damage: boolean = false;

    public lives: number = 6;
    public points: number = 0;

    constructor(seed?: string) {
        const currentDate = new Date();
        if (seed) {
            this.seed = seed
            this.rng = seedrandom(seed)
        } else {
            const truncatedDate = `${currentDate.getMonth() + 1}-${currentDate.getDate()}-${currentDate.getFullYear()}`;
            this.seed = truncatedDate
            this.rng = seedrandom(this.seed);
        }
        this.grid = new Array(this.gridSize * this.gridSize)
            .fill(0)
            .map((v, idx) => {
                return new Node(
                    idx,
                    Math.floor(this.rng() * 12)
                )
            })
        this.moves = []
        this.nextId = 36
    }

    // Restart game to the beggining with same seed
    public restart() {
        this.rng = seedrandom(this.seed)
        this.grid = new Array(this.gridSize * this.gridSize)
            .fill(0)
            .map((v, idx) => {
                return new Node(
                    idx,
                    Math.floor(this.rng() * 12)
                )
            })
        this.nextId = 36
        this.lives = 6
        this.points = 0
        this.moves = []
        return {
            grid: this.toArray(),
            lives: this.lives,
            points: this.points
        }
    }

    // Reset game to the beggining
    public reset(grid: number[]) {
        this.regrow = false;
        this.damage = false;
        this.lives = 6;
        this.points = 0;
        this.moves = []
        this.rng = seedrandom(this.seed);
        this.grid = grid.map((v, idx) => {
            return new Node(idx, v);
        })
    }

    // Direction:
    // 0 - Up
    // 1 - Down
    // 2 - Left
    // 3 - Right
    // Position: 0 - 5
    public copyLine(direction: number, position: number): Slice {
        const s: Slice = {
            indexes: [],
            values: [],
            grow: 0,
            mult: 0
        }

        switch (direction) {
            case 0: // Up
                for (let i = 0; i < this.gridSize; i++) {
                    s.indexes.push(i * this.gridSize + position)
                    s.values.push(this.grid[i * this.gridSize + position])
                }
                break;
            case 1: // Down
                for (let i = this.gridSize - 1; i >= 0; i--) {
                    s.indexes.push(i * this.gridSize + position)
                    s.values.push(this.grid[i * this.gridSize + position])
                }
                break;
            case 2: // Left
                for (let i = 0; i < this.gridSize; i++) {
                    s.indexes.push(i + this.gridSize * position)
                    s.values.push(this.grid[i + this.gridSize * position])
                }
                break;
            case 3: // Right
                for (let i = this.gridSize - 1; i >= 0; i--) {
                    s.indexes.push(i + this.gridSize * position)
                    s.values.push(this.grid[i + this.gridSize * position])
                }
                break;
        }

        return s;
    }

    // Join fruits in a slice and calculate growth and multiplication
    public consumeSlice(s: Slice): Slice {
        // Consumed
        const c: Slice = {              // C for consumed
            indexes: [...s.indexes],
            values: [],
            grow: 0,
            mult: 0
        }

        // Sort empty spaces to start
        c.values = s.values.sort((a, b) => Math.max(a.value, 15) - Math.max(b.value, 15))

        // orig = Origin
        // targ = Target
        // grow = How much fruits to gros on this iteration
        // mult = Multiplier for this iteration
        let orig = 0;
        do {
            if (c.values[orig].value < 15) {
                // if (c.values[orig].value === c.values[orig + 1].value) c.mult++
                if (c.values[orig].getColor() === c.values[orig + 1].getColor()) {
                    if (c.values[orig].value === 14) {
                        // When merged a mango, regrow all grid
                        this.regrow = true
                        c.values[orig].value = 15
                        c.values[orig + 1].value = 16
                    } else {
                        // Sum points
                        this.points += GetFruitPoints(c.values[orig].value) + GetFruitPoints(c.values[orig + 1].value)
                        // Grab a random fruit from next color and set to origin
                        c.values[orig].value = FruitsNextLevel[c.values[orig].getColor()]
                            + Math.floor(this.rng() * (FruitsQuant[c.values[orig].getColor()] - 1))
                        this.animations.push({ name: 'blink', position: c.indexes[orig], value: GetFruitByIndex(c.values[orig].value) })
                    }
                    // Remove target slot 
                    c.values.splice(orig + 1, 1);
                    // Fill remaining slots with empty spaces
                    c.values.push(new Node(this.nextId, 16));
                    this.damage = false
                    this.nextId++;
                    c.grow++
                    orig++;
                } else {
                    orig++;
                }
            } else {
                orig++;
            }
        } while (orig < this.gridSize - 1)

        const emptySlots = c.values.reduce((a, b) => a + (b.value == 16 ? 1 : 0), 0);
        c.grow = Math.min(emptySlots, Math.max(0, c.grow - 1))
        return c;
    }

    // Grow some amount of fruits back
    public growSlice(s: Slice): Slice {
        const g = {                      // g for Growth
            indexes: [...s.indexes],
            values: [...s.values],
            grow: s.grow,
            mult: s.mult,
        }
        while (g.grow > 0) {
            g.values[this.gridSize - g.grow].id = this.nextId
            g.values[this.gridSize - g.grow].value = Math.floor(this.rng() * (6 + g.mult));
            g.grow--;
            this.nextId++;
            this.animations.unshift({ name: 'grow', position: g.indexes[this.gridSize - g.grow], value: '' })
        }

        return g;
    }

    // Glue the result slice back to grid
    public glueSlice(s: Slice) {
        for (let i = 0; i < this.gridSize; i++) {
            this.grid[s.indexes[i]] = s.values[i]
        }
    }

    // Count points contained in a slice
    public countPoints(s: Slice) {
        return s.values.reduce((acc, v) => acc + GetFruitPoints(v.value), 0)
    }

    public toArray(): number[][] {
        return this.grid.map(n => {
            return [n.id, n.value]
        })
    }

    // Direction:
    // 0 - Up
    // 1 - Down
    // 2 - Left
    // 3 - Right
    public endTurn(direction: number): EndTurnReturn {
        if (this.lives == 0) {
            // There is no lifes left
            return {
                grid: this.toArray(),
                animations: this.animations.splice(0)
            }
        }
        // Set damage to true in case it doesn't change
        this.damage = true;
        this.moves.push(direction)
        for (let row = 0; row < this.gridSize; row++) {
            let s = this.copyLine(direction, row);
            s = this.consumeSlice(s);
            s = this.growSlice(s);
            this.glueSlice(s);
        }
        if (this.regrow) {
            for (let row = 0; row < this.gridSize; row++) {
                let s = this.copyLine(direction, row);
                // Sum one grow for each empty space on slice
                s.grow = s.values.reduce((a, c) => a + (c.value == 16 ? 1 : 0), 0);
                s = this.growSlice(s);
                this.glueSlice(s);
            }
        }
        this.regrow = false
        if (this.damage) this.lives = Math.max(0, this.lives - 1)
        return {
            grid: this.toArray(),
            animations: this.animations.splice(0)
        }
    }

    // Finalize count points, return grid and animation for the remaining elements
    public endHarvest(): EndHarvestReturn {
        let points = 0
        for (let row = 0; row < this.gridSize; row++) {
            let s = this.copyLine(2, row);
            points += this.countPoints(s);
        }
        points += this.points
        const grid = this.grid.map((e) => e.value)
        const animations = grid.map(
            (e, idx) => { return { name: 'blink', position: idx, value: GetFruitByIndex(e) } }
        ).filter(e => e.value != '')
        return {
            grid,
            animations,
            points,
            moves: this.moves
        }
    }

}