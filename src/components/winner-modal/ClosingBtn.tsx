import React, { type FC } from 'react'


type ClosingBtnProps = {
    onClick: () => void;
}

const ClosingBtn: FC<ClosingBtnProps> = ({ onClick }) => {
    return (
        <button
            onClick={onClick}
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-1 px-2 rounded"
        >
            Close
        </button>
    )
}

export default ClosingBtn