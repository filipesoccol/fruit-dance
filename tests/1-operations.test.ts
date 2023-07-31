import { FruitGrid } from "../src/classes/fruits"

describe("Test multiple fruit operations", () => {
    it("Check start status for grid seed 0", () => {
        const grid = new FruitGrid('0');
        expect(grid.lives).toBe(6);
        expect(grid.points).toBe(0);
        expect(grid.toArray()).toHaveLength(36);
    });

    it("Compare two grids generated with same Seed", () => {
        const grid1 = new FruitGrid('0');
        const grid2 = new FruitGrid('0');
        expect(grid1.toArray()).toStrictEqual(grid2.toArray())
    });

    it("Test Different type of slices", () => {
        const grid = new FruitGrid('0');
        grid.reset([
            1, 1, 1, 1, 1, 2,
            2, 2, 2, 2, 2, 3,
            3, 3, 3, 3, 3, 4,
            4, 4, 4, 4, 4, 5,
            5, 5, 5, 5, 5, 6,
            6, 6, 6, 6, 6, 7,
        ])
        // Test Slices
        let slice = grid.copyLine(2, 0);
        expect(slice.values.map(
            (v) => { return v.value }
        )).toStrictEqual([1, 1, 1, 1, 1, 2])
        slice = grid.copyLine(3, 0);
        expect(slice.values.map(
            (v) => { return v.value }
        )).toStrictEqual([2, 1, 1, 1, 1, 1])
        slice = grid.copyLine(0, 0);
        expect(slice.values.map(
            (v) => { return v.value }
        )).toStrictEqual([1, 2, 3, 4, 5, 6])
        slice = grid.copyLine(1, 0);
        expect(slice.values.map(
            (v) => { return v.value }
        )).toStrictEqual([6, 5, 4, 3, 2, 1])
        slice = grid.copyLine(2, 5);
        expect(slice.values.map(
            (v) => { return v.value }
        )).toStrictEqual([6, 6, 6, 6, 6, 7])
        slice = grid.copyLine(0, 5);
        expect(slice.values.map(
            (v) => { return v.value }
        )).toStrictEqual([2, 3, 4, 5, 6, 7])
    });

    it("Test Different type of slices", () => {
        const grid = new FruitGrid('0');
        grid.reset([
            0, 5, 0, 5, 0, 5,
            1, 1, 1, 1, 1, 1,
            0, 0, 5, 1, 5, 1,
            0, 1, 5, 0, 5, 0,
            0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0,
        ])
        // Test Slice 1
        let slice = grid.copyLine(2, 0);
        let consumed = grid.consumeSlice(slice);
        expect(consumed.values.map(
            (v) => { return v.value }
        )).toStrictEqual([0, 5, 0, 5, 0, 5])
        expect(consumed.mult).toBe(0)
        expect(consumed.grow).toBe(0)
        // Test Slice 2
        slice = grid.copyLine(2, 1);
        consumed = grid.consumeSlice(slice);
        expect(consumed.values.map(
            (v) => { return v.value }
        )).toStrictEqual([8, 5, 7, 16, 16, 16])
        expect(consumed.mult).toBe(0)
        expect(consumed.grow).toBe(2)
        // Test Slice 3
        slice = grid.copyLine(2, 2);
        consumed = grid.consumeSlice(slice);
        expect(consumed.values.map(
            (v) => { return v.value }
        )).toStrictEqual([6, 5, 1, 5, 1, 16])
        expect(consumed.mult).toBe(0)
        expect(consumed.grow).toBe(1)
        // Test Slice 4
        slice = grid.copyLine(2, 3);
        consumed = grid.consumeSlice(slice);
        expect(consumed.values.map(
            (v) => { return v.value }
        )).toStrictEqual([8, 5, 0, 5, 0, 16])
        expect(consumed.mult).toBe(0)
        expect(consumed.grow).toBe(0)
    });
});