import React from 'react'

function Tiltle({ text1, text2 }) {
  return (
    <div className='inline-flex gap-2 items-center mb-3'>
      <p className='text-gray-400'>
        {text1} <span className='text-white font-medium'>{text2}</span>
      </p>
      <p className='w-8 sm:w-12 h-px sm:h-0.5 bg-white'></p>
    </div>
  )
}

export default Tiltle