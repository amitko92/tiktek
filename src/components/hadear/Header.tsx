import React, { type FC } from 'react'


type HeaderProps = {
  restartGame: () => void;
}

const Header: FC<HeaderProps> = ({restartGame}) => {
  return (
    <div className='h-1/9 flex items-center justify-center'>
      <button 
      onClick={restartGame}
      className='text-white font-bold py-2 px-16 rounded cursor-pointer bg-blue-500 hover:bg-blue-700'>
        Restart
      </button>
    </div>
  )
}

export default Header