import type { IBoardCell } from "../interfaces/game.interface";


export function createInitBoard(): IBoardCell[][] {

    return [
        [createInitBoardCell(0), createInitBoardCell(1), createInitBoardCell(2)],
        [createInitBoardCell(3), createInitBoardCell(4), createInitBoardCell(5)],
        [createInitBoardCell(6), createInitBoardCell(7), createInitBoardCell(8)],
    ];
}

function createInitBoardCell(index: number): IBoardCell {
    return {
        value: null,
        lastModifiedTurn: 0,
        index: index
    };
}