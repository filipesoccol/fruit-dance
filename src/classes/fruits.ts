import crypto from 'crypto';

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
export const FruitPoints: number[] = [1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 8, 8, 16, 0, 100];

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

export class FruitGrid {

    private nextId: number = 0
    private gridSize: number = 6;
    public grid: Node[];
    public animations: AnimationStructure[] = [];

    public regrow: boolean = false;
    public damage: boolean = false;

    public lives: number = 6;
    public points: number = 0;

    constructor(init: number[][] = []) {
        if (init.length < 1) {
            const currentDate = new Date();
            const truncatedDate = currentDate.toLocaleDateString();
            const map = crypto.createHash('sha256').update(truncatedDate).digest('hex');
            this.grid = new Array(this.gridSize * this.gridSize)
                .fill(0)
                .map((v, idx) => {
                    return new Node(
                        idx,
                        // Math.floor(Math.random() * 12)
                        // Math.floor((1.0 / parseInt(map.charAt(idx), 16)) * 18)
                        Math.floor(parseInt(map.charAt(idx), 16) * 0.8)
                    )
                })
            this.nextId = 36
        } else {
            this.grid = init.map(v => {
                return new Node(v[0], v[1])
            })
            this.nextId = this.grid.reduce((a, b) => {
                if (b.id >= a) return b.id + 1;
                return a
            }, 0)
        }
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
        let grow = 0;
        do {
            if (c.values[orig].value < 15) {
                if (c.values[orig].value === c.values[orig + 1].value) c.mult++
                if (c.values[orig].getColor() === c.values[orig + 1].getColor()) {
                    if (c.values[orig].value === 14) {
                        this.regrow = true
                        c.values[orig].value = 15
                        c.values[orig + 1].value = 16
                    } else {
                        // Grab a random fruit from next color and set to origin
                        this.points += GetFruitPoints(c.values[orig].value) + GetFruitPoints(c.values[orig + 1].value)
                        c.values[orig].value = FruitsNextLevel[c.values[orig].getColor()]
                            + Math.floor(Math.random() * (FruitsQuant[c.values[orig].getColor()] - 1))
                        this.animations.push({ name: 'blink', position: c.indexes[orig], value: GetFruitByIndex(c.values[orig].value) })
                    }
                    // Remove target slot 
                    c.values.splice(orig + 1, 1);
                    // Fill remaining slots with empty spaces
                    c.values.push(new Node(this.nextId, 16));
                    this.damage = false
                    this.nextId++;
                    grow++;
                    orig++;
                } else {
                    orig++;
                    c.grow += grow;
                    grow = 0;
                }
            } else {
                orig++;
            }
        } while (orig < this.gridSize - 1)

        const emptySlots = c.values.reduce((a, b) => a + (b.value == 16 ? 1 : 0), 0);
        c.grow = Math.min(emptySlots, Math.max(0, c.grow - 1))
        return c;
    }

    public growSlice(s: Slice): Slice {
        // Grown
        const g = {                      // g for Growth
            indexes: [...s.indexes],
            values: [...s.values],
            grow: s.grow,
            mult: s.mult,
        }

        while (g.grow > 0) {
            g.values[this.gridSize - g.grow].id = this.nextId
            g.values[this.gridSize - g.grow].value = Math.floor(Math.random() * (6 + g.mult));
            g.grow--;
            this.nextId++;
            this.animations.unshift({ name: 'grow', position: g.indexes[this.gridSize - g.grow] })
        }

        return g;
    }

    // Direction:
    // 0 - Up
    // 1 - Down
    // 2 - Left
    // 3 - Right
    public endTurn(direction: number): EndTurnReturn {
        if (this.lives == 0) {
            return {
                grid: this.toArray(),
                animations: this.animations.splice(0)
            }
        }
        this.damage = true;
        for (let row = 0; row < this.gridSize; row++) {
            let s = this.copyLine(direction, row);
            s = this.consumeSlice(s);
            s = this.growSlice(s);
            for (let i = 0; i < this.gridSize; i++) {
                this.grid[s.indexes[i]] = s.values[i]
            }
        }
        if (this.regrow) {
            for (let row = 0; row < this.gridSize; row++) {
                let s = this.copyLine(direction, row);
                s.grow = s.values.reduce((a, c) => a + (c.value == 16 ? 1 : 0), 0);
                s = this.growSlice(s);
                for (let i = 0; i < this.gridSize; i++) {
                    this.grid[s.indexes[i]] = s.values[i];
                }
            }
        }
        this.regrow = false
        if (this.damage) this.lives = Math.max(0, this.lives - 1)
        return {
            grid: this.toArray(),
            animations: this.animations.splice(0)
        }
    }

    public toArray(): number[][] {
        return this.grid.map(n => {
            return [n.id, n.value]
        })
    }
}