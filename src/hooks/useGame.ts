import { useCallback, useEffect, useReducer, useState } from "react";
import type { IBoardCell, Value } from "../interfaces/game.interface";
import { createInitBoard } from "../utils/create-init-board";
import { gameReducer } from "../reducers/gameReducer";
import { checkWinner } from "../utils/check-winner";



export const useGame = () => {

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [gameState, setGameState] = useReducer(gameReducer, {
        board: createInitBoard(),
        currentTurnNumber: 0,
        winner: null,
    });

    const handleUserKeyPress = useCallback((event: KeyboardEvent) => {

        event.preventDefault();
        const { keyCode } = event;

        if (!(keyCode >= 97 && keyCode <= 105) && !(keyCode >= 49 && keyCode <= 57)) {
            return;
        }

        const cellRowIndex = keyCode >= 97 ? Math.floor((keyCode - 97) / 3) : Math.floor((keyCode - 49) / 3);
        const cellColIndex = keyCode >= 97 ? (keyCode - 97) % 3 : (keyCode - 49) % 3;
        const board = gameState.board;
        const cell = board[cellRowIndex][cellColIndex];
        //console.log(`Cell clicked: Row ${cellRowIndex}, Column ${cellColIndex}`);
        handleCellClick(cell);

    }, []);

    useEffect(() => {

        window.addEventListener("keydown", handleUserKeyPress);

        return () => {
            window.removeEventListener("keydown", handleUserKeyPress);
        };
    }, [handleUserKeyPress]);

    useEffect(() => {

        // Check for a winner after each turn
        const winner = checkWinner(gameState.board);

        if (winner) {

            setIsModalOpen(true);
            setWinner(winner);
        }

    }, [gameState.board]);

    function handleCellClick(cell: IBoardCell) {

        console.log(`Cell clicked: Row ${cell.index}, Column ${cell.lastModifiedTurn} (${cell.value})`);

        // Check if the cell is already occupied or if the game has a winner
        if (cell.value || gameState.winner) {
            return;
        }

        const newBoard: IBoardCell[][] = gameState.board.map(row =>
            row.map(c => {

                const currentTurnNumber = gameState.currentTurnNumber;

                if (c.index === cell.index) {
                    return { ...c, value: currentTurnNumber % 2 === 0 ? 'X' : 'O', lastModifiedTurn: currentTurnNumber };
                }

                if (currentTurnNumber - c.lastModifiedTurn > 6 && c.value) {
                    // If the cell was modified more than 3 turns ago, reset its value
                    return { ...c, value: null, lastModifiedTurn: currentTurnNumber };
                }

                // Otherwise, return the cell unchanged
                return c;
            }
                /*
                    c.index === cell.index ? { 
                        ...c, 
                        value: gameState.currentTurnNumber % 2 === 0 ? 'X' : 'O', lastModifiedTurn: gameState.currentTurnNumber 
                    } : { ...c, }*/
            )
        );

        setGameState({
            type: 'TURN',
            board: newBoard,
        });
    }

    function restartGame() {

        setIsModalOpen(false);

        setGameState({
            type: 'RESTERT',
        });
    }

    function setWinner(winner: Value) {
        setGameState({
            type: 'SET_WINNER',
            winner,
        });
    }

    return {
        restartGame, handleCellClick, gameState,
        isModalOpen, setIsModalOpen
    };
}

