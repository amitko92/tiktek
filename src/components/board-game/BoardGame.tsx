import React, { type FC } from 'react';
import type { IBoardCell } from '../../interfaces/game.interface';


type BoardGameProps = {
    board: IBoardCell[][];
    handleCellClick: (cell: IBoardCell) => void;
}

const BoardGame: FC<BoardGameProps> = ({ board, handleCellClick }) => {


    return (
        <div className='h-8/9 flex items-center justify-center'>
            <div className='grid grid-cols-3 gap-2'>
            {board.map(row => {
                return row.map((cell) => {
                    return (
                        <div
                            onClick={() => handleCellClick(cell)}
                            className={`
                                h-44 w-44 flex items-center justify-center bg-white border border-gray-300 rounded-lg 
                                shadow-sm text-2xl font-bold cursor-pointer hover:bg-gray-100 transition-colors duration-200
                                `}
                            key={`cell-${cell.index}`}>
                            {cell.value}
                        </div>
                    );
                })
            })}
            </div>
        </div>
    );
}

export default BoardGame;