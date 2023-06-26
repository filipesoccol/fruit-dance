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

export class FruitGrid {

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

    public consumeLeft(): number[] {
        let origin = 0 //Index to compare with target element
        let target = 1 //Next iteration element
        let grow = 0 // How many fruits should grow at the end of the line
        let combo = 0 // Joined fruits

        const reset = () => {
            origin = 0;
            target = 0;
            grow = 0;
            combo = 0;
        }

        for (let row = 0; row < 6; row++) {
            reset();
            while (origin < 5) {
                target = origin + 1;
                if (this.grid[(row * 6) + origin] < 15) {
                    while (GetFruitColor(this.grid[(row * 6) + target]) == GetFruitColor(this.grid[(row * 6) + origin])) {
                        combo++;
                        if (combo > 1) grow++;
                        for (let i = target; i < 6; i++) {
                            if (i == 5) this.grid[row * 6 + i] = 15
                            else this.grid[row * 6 + i] = this.grid[row * 6 + i + 1]
                        }
                        target++;
                    }
                    while (grow > 0) {
                        this.grid[row * 6 + (6 - grow)] = Math.floor(Math.random() * 6);
                        grow--;
                    }
                }
                origin++;
            }
        }
        return this.grid
    }

    public toArray(): number[] {
        return this.grid;
    }
}