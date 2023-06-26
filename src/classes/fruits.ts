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
    mango = '🥭'
}

export const FruitPoints: number[] = [1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 8, 8, 16];

export const GetFruitByIndex = (index: number) => {
    return Object.values(Fruits)[index]
}

export const GetFruitName = (index: number) => {
    return Object.keys(Fruits)[index]
}

export class FruitGrid {

    public grid: number[]

    constructor(init: number[] = []) {
        if (init.length < 1) {
            this.grid = new Array(36).fill(0).map(() => {
                return Math.floor(Math.random() * 15);
            })
        } else {
            this.grid = init
        }
    }

    public consumeLeft(): number[] {
        for (let i = 0; i < 6; i++) {
            for (let j = 0; j < 6; j++) {
                this.grid[i + j * 6] = ((this.grid[i + j * 6] + 1) % 15);
            }
        }
        return this.grid
    }

    public toArray(): number[] {
        return this.grid;
    }
}