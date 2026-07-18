import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTask = () => {
    const [UserData,setUserData] = useContext(AuthContext)
  return (
    <div className='bg-black p-5 rounded mt-5 h-60 '>
        <div className='bg-[#4C4F54] mb-2 py-2 px-4 flex justify-between rounded'>
            <h2 className='w-1/5 text-lg font-medium  text-white'>Employee Name</h2>
            <h3 className='w-1/5 text-lg font-medium  text-white'>New Task</h3>
            <h3 className='w-1/5 text-lg font-medium  text-white'>Active Task</h3>
            <h3 className='w-1/5 text-lg font-medium  text-white'>Completed</h3>
            <h3 className='w-1/5 text-lg font-medium  text-white'>Failed</h3>
        </div>
        
        <div className='h-[80%] overflow-auto'>
            {UserData.map(function(elem,idx){
                return <div key={idx} className='border-2 border-blue-50  mb-2 py-2 px-4 flex justify-between rounded'>
            <h2 className='w-1/5 text-lg font-medium  text-white'>{elem.firstName}</h2>
            <h3 className='w-1/5 text-lg font-medium  text-white'>{elem.taskNumbers.newTask}</h3>
            <h3 className='w-1/5 text-lg font-medium  text-white'>{elem.taskNumbers.active}</h3>
            <h3 className='w-1/5 text-lg font-medium  text-white'>{elem.taskNumbers.completed}</h3>
            <h3 className='w-1/5 text-lg font-medium  text-white'>{elem.taskNumbers.failed}</h3>
        </div>
            })}
        </div>

    </div>
  )
}

export default AllTask