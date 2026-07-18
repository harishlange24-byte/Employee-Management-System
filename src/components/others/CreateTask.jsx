import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const CreateTask = () => {

    const [UserData,setUserData] = useContext(AuthContext)


    const [taskTitle,setTaskTitle]  = useState('')
     const [taskDescription,setTaskDescription]  = useState('')
      const [taskDate,setDate]  = useState('')
       const [assignTo,setAssignTo]  = useState('')
        const [category,setCategory]  = useState('')

    const  [newtask,setNewTask] = useState({})

    const SubmitHandler = (e)=>{
             e.preventDefault()
             setNewTask({taskTitle,taskDescription,taskDate,category,active:false,newTask:true,failed:false,completed:false})
             const data = UserData
             data.forEach(function(elem){
                if(assignTo == elem.firstName){
                    elem.tasks.push(newtask)
                    elem.taskNumbers.newTask = elem.taskNumbers.newTask+1
                }
             })
             setUserData(data)
             console.log(data)

             
             setAssignTo('')
             setCategory('')
             setDate('')
             setTaskDescription('')
             setTaskTitle('')
             
            
    }
  return (
    <div> <div className='p-5 bg-black mt-7 rounded'>
        <form onSubmit={SubmitHandler}  className='flex flex wrap w-full items-start justify-between'> 
            <div className='w-1/2'>
                <div>
                    <h3 className='text-sm text-gray-300 mb-0.5'>Task Title</h3>
                    <input 
                     value= {taskTitle}
                    onChange={(e)=>{
                       setTaskTitle(e.target.value)
                    }}
                     className='text-white text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px]  border-gray-300  placeholder-zinc-400' type='text' placeholder='Enter Title'/>
                </div>
                <div>
                    <h3 className='text-sm text-gray-300 mb-0.5'>Date</h3>
                    <input
                     value= {taskDate}
                    onChange={(e)=>{
                       setDate(e.target.value)
                    }}
                     className='text-white text-sm py-1 px-2 w-4/5  rounded outline-none bg-transparent border-[1px]  border-gray-300  ' type='date' placeholder='Date'/>
                </div>
                <div>
                    <h3  className='text-sm text-gray-300 mb-0.5'>Assign to</h3>
                    <input
                    value= {assignTo}
                    onChange={(e)=>{
                       setAssignTo(e.target.value)
                    }} className='text-white text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-300  placeholder-zinc-400' type='text' placeholder='Devloper'/>

                </div>
                <div>
                    <h3 className='text-sm text-gray-300 mb-0.5' >Category</h3>
                    <input
                    value= {category}
                    onChange={(e)=>{
                       setCategory(e.target.value)
                    }} className='text-white text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px]  border-gray-300  placeholder-zinc-400' type='Category' placeholder='Category' />
                </div>

            </div>
            <div className='w-2/5 flex flex-col items-start'>
            <h3 className='text-sm text-gray-300 mb-0.5'>Description</h3>
            <textarea
            value= {taskDescription}
                    onChange={(e)=>{
                       setTaskDescription(e.target.value)
                    }}
             className='text-white w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border-[1px]  border-gray-300 placeholder-zinc-400' type='text' placeholder='Description' name='' id=''/>
            <button className='bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 w-full'>Create Task</button>

            </div>

        </form>

       
       </div></div>
  )
}

export default CreateTask