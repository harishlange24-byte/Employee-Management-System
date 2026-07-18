import React from 'react'

const TaskListNumbers = ({data}) => {
  return (
    <div className='flex flex-nowrap m-10 justify-between gap-5 screen'>
         <div className=' w-[45%] py-6 px-9 bg-[#0B2B26] rounded-xl'>
         <h2 className='text-3xl font-semibold text-white'>{data.taskNumbers.newTask}</h2>
         <h3 className='text-xl font-medium text-white'>New Task</h3>
         </div>

           <div className=' w-[45%] py-6 px-9 bg-[#163832] rounded-xl'>
         <h2 className='text-3xl font-semibold text-white'>{data.taskNumbers.completed}</h2>
         <h3 className='text-xl font-medium text-white'>Compelete Task</h3></div>

           <div className=' w-[45%] py-6 px-9 bg-[#235347] rounded-xl'>
         <h2 className='text-3xl font-semibold text-white'>{data.taskNumbers.active}</h2>
         <h3 className='text-xl font-medium text-white'>Accept Task</h3></div>

           <div className=' w-[45%] py-6 px-9 bg-[#BEB69B] rounded-xl'>
         <h2 className='text-3xl font-semibold text-white'>{data.taskNumbers.failed}</h2>
         <h3 className='text-xl font-medium text-white'>Failed Task</h3></div>
    </div>
  )
}

export default TaskListNumbers