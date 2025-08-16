import React, { type FC } from 'react';
import type { Value } from '../../interfaces/game.interface';
import ClosingBtn from './ClosingBtn';

type Props = {
    onClose: () => void;
    winner: Value;
}

const ModalContent: FC<Props> = ({ winner, onClose }) => {
    return (
        <div className='fixed top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-zinc-50 p-3 rounded-lg shadow-lg w-100 z-50'>
            
            <div className='flex flex-row items-center justify-center pb-2'>
                <h2 className="text-[1.5rem] font-bold">Game Over</h2>
            </div>

            <div className='w-[100%] h-[1px] flex items-center justify-center w-1/2 bg-gradient-to-r from-stone-50 via-stone-950 to-stone-50 ... mb-4' />
            
            <div className="flex flex-row items-end justify-between p-2 h-12">
                <p className='text-[1.25rem] font-semibold'>
                    {`The winner is: ${winner}`}
                </p>
                <ClosingBtn onClick={onClose}/>
            </div>
        </div>
    );
}

export default ModalContent;