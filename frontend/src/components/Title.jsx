import React from 'react'

const Title = ({ tex1, tex2 }) => {
  return (
    <div className='text-center'>
      <h2 className='text-3xl sm:text-4xl font-bold text-gray-800'>
        <span className='text-gray-500'>{tex1} </span>
        <span className='text-black'>{tex2}</span>
      </h2>

      <div className='w-16 h-[2px] bg-black mx-auto mt-4 rounded-full'></div>
    </div>
  )
}

export default Title