export enum Fruits {
    pear = '🍐',
    melon = '🍈',
    greenapple = '🍏',
    kiwi = '🥝',
    avocado = '🥑',
    cherry = '🍒',
    strawberry = '🍓',
    apple = '🍎',
    watermelon = '🍉',
    pineapple = '🍍',
    banana = '🍌',
    lime = '🍋',
    peach = '🍑',
    orange = '🍊',
    mango = '🥭',
    empty = ''
}

export enum FruitRGBColors {
    green = '#6bc200',
    red = '#ff3842',
    yellow = '#f5c400',
    orange = '#fe7e2f',
    white = '#ffffff',
    empty = '#00000000'
}

export const FruitsLevel: number[] = [5, 9, 12, 14, 15]
export const FruitsQuant: number[] = [5, 4, 3, 2, 1]
export const FruitColors: number[] = [0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 3, 3, 4, 5];
export const FruitPoints: number[] = [1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 8, 8, 16, 0];

export const GetFruitByIndex = (index: number) => {
    return Object.values(Fruits)[index]
}

export const GetFruitName = (index: number) => {
    return Object.keys(Fruits)[index]
}

export const GetFruitColor = (index: number) => {
    return FruitColors[index]
}

export const GetFruitRGBColor = (index: number) => {
    return Object.values(FruitRGBColors)[GetFruitColor(index)]
}

interface Slice {
    indexes: number[]
    values: number[]
    grow: number
    mult: number
}

export class FruitGrid {

    private gridSize: number = 6;
    public grid: number[]

    constructor(init: number[] = []) {
        if (init.length < 1) {
            this.grid = new Array(36).fill(0).map(() => {
                return Math.floor(Math.random() * 8);
            })
        } else {
            this.grid = init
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
                for (let i = this.gridSize - 1; i >= 0; i--) {
                    s.indexes.push(i * this.gridSize + position)
                    s.values.push(this.grid[i * this.gridSize + position])
                }
                break;
            case 1: // Down
                for (let i = 0; i < this.gridSize; i++) {
                    s.indexes.push(i * this.gridSize + position)
                    s.values.push(this.grid[i * this.gridSize + position])
                }
                break;
            case 2: // Left
                for (let i = 0; i < this.gridSize; i++) {
                    s.indexes.push(i + this.gridSize * position)
                    s.values.push(this.grid[i * this.gridSize + position])
                }
                break;
            case 3: // Right
                for (let i = this.gridSize - 1; i >= 0; i--) {
                    s.indexes.push(i + this.gridSize * position)
                    s.values.push(this.grid[i * this.gridSize + position])
                }
                break;
        }

        return s;
    }

    public consumeSlice(s: Slice): Slice {
        const c: Slice = {                      // c from consumed
            indexes: [...s.indexes],
            values: [],
            grow: 0,
            mult: 0,
        }

        // Squeeze phase - Remove empty spaces between fruits
        c.values = s.values.filter(e => e != 16);
        // Fill with empty spaces the line
        while (c.values.length < 6) {
            c.values.push(16);
        }

        // orig = Origin
        // targ = Target
        // grow = How much fruits to gros on this iteration
        // mult = Multiplier for this iteration
        let orig = 0;
        let grow = 0;
        do {
            if (c.values[orig] < 16) {
                if (c.values[orig] == c.values[orig + 1]) c.mult++
                if (GetFruitColor(c.values[orig]) === GetFruitColor(c.values[orig + 1])) {
                    // Grab a random fruit from next color and set to origin
                    c.values[orig] = FruitsLevel[GetFruitColor(c.values[orig])]
                        + Math.floor(Math.random() * FruitsQuant[GetFruitColor(c.values[orig]) + 1])
                    // Remove target slot 
                    c.values.splice(orig + 1, 1);
                    c.values.push(16)
                    grow++
                }
                else {
                    orig++;
                    c.grow += grow;
                    grow = 0;
                }
            } else {
                orig++
            }
        } while (orig < this.gridSize - 1)

        c.grow = Math.max(0, c.grow - 1)
        return c;
    }


    public growSlice(s: Slice): Slice {
        const g = {                      // c from consumed
            indexes: [...s.indexes],
            values: [...s.values],
            grow: s.grow,
            mult: s.mult,
        }

        while (g.grow > 0) {
            g.values[this.gridSize - g.grow] = Math.random() * (6 + g.mult);
            g.grow--;
        }

        return g;
    }

    // Direction:
    // 0 - Up
    // 1 - Down
    // 2 - Left
    // 3 - Right
    public endTurn(direction: number): number[] {

        for (let row = 0; row < this.gridSize; row++) {
            let s = this.copyLine(direction, row);
            s = this.consumeSlice(s);
            s = this.growSlice(s);
            for (let i = 0; i < this.gridSize; i++) {
                this.grid[s.indexes[i]] = s.values[i]
            }
        }
        // for (let row = 0; row < 6; row++) {
        //     reset();
        //     while (origin < 5) {
        //         target = origin + 1;
        //         if (this.grid[(row * 6) + origin] < 15) {
        //             while (GetFruitColor(this.grid[(row * 6) + target]) == GetFruitColor(this.grid[(row * 6) + origin])) {
        //                 combo++;
        //                 if (combo > 1) grow++;
        //                 for (let i = target; i < 6; i++) {
        //                     if (i == 5) this.grid[row * 6 + i] = 15
        //                     else this.grid[row * 6 + i] = this.grid[row * 6 + i + 1]
        //                 }
        //                 target++;
        //             }
        //             while (grow > 0) {
        //                 this.grid[row * 6 + (6 - grow)] = Math.floor(Math.random() * 6);
        //                 grow--;
        //             }
        //         }
        //         origin++;
        //     }
        // }
        return this.grid
    }

    public toArray(): number[] {
        return this.grid;
    }
}