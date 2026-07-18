import React from 'react'

const AcceptTask = ({data}) => {
  return (
     <div className='flex-shrink-0 h-full w-[300px] bg-[#012829] rounded-2xl'>
        <div className='flex items-center justify-between px-4 py-4 '>
            <h2 className=' rounded-2xl font-medium text-white px-4 py-2 bg-[#7bceb9]'>{data.category}</h2>
            <h3 className=' text-white font-sm'>{data.taskDate}</h3>
        </div>
        <div className='px-5 py-3'>
           <h2 className='font-bold text-2xl text-white'>{data.taskTitle}</h2>
           <p className='text-white text-sm mt-2'>{data.taskDescription}</p>
             <div className='flex justify-between mt-4'>
                <button className='bg-white py-1 px-2 text-sm rounded-xl'>Mark as Completed</button>
                 <button className='bg-white py-1 px-2 text-sm rounded-xl'>Mark as Failed</button>
            </div>
        </div>
    </div>
  )
}

export default AcceptTask