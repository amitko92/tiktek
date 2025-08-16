import type { IBoardCell, Value } from "../interfaces/game.interface";


const rowsToCheck = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
];

const colsToCheck = [
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
];

const diagonalsToCheck = [
    [0, 4, 8],
    [2, 4, 6],
];

export function checkWinner(board: IBoardCell[][]): Value {

    // Check rows
    for (const row of rowsToCheck) {
        const [a, b, c] = row;
        if (board[Math.floor(a / 3)][a % 3].value &&
            board[Math.floor(a / 3)][a % 3].value === board[Math.floor(b / 3)][b % 3].value &&
            board[Math.floor(a / 3)][a % 3].value === board[Math.floor(c / 3)][c % 3].value) {
            return board[Math.floor(a / 3)][a % 3].value;
        }
    }
    // Check columns
    for (const col of colsToCheck) {
        const [a, b, c] = col;
        if (board[Math.floor(a / 3)][a % 3].value &&
            board[Math.floor(a / 3)][a % 3].value === board[Math.floor(b / 3)][b % 3].value &&
            board[Math.floor(a / 3)][a % 3].value === board[Math.floor(c / 3)][c % 3].value) {
            return board[Math.floor(a / 3)][a % 3].value;
        }

    }

    // Check diagonals
    for (const diag of diagonalsToCheck) {
        const [a, b, c] = diag;
        if (board[Math.floor(a / 3)][a % 3].value &&
            board[Math.floor(a / 3)][a % 3].value === board[Math.floor(b / 3)][b % 3].value &&
            board[Math.floor(a / 3)][a % 3].value === board[Math.floor(c / 3)][c % 3].value) {
            return board[Math.floor(a / 3)][a % 3].value;
        }
    }

    // If no winner, return null    
    return null;
}