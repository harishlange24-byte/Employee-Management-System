import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import FailedTask from './FailedTask'
import CompeleteTask from './CompeleteTask'

const TaskList = ({data}) => {
  return (
   <div id='tasklist' className='flex mt-10 py-10 px-5 items-center  justify-start gap-5  h-[50vh] w-full flex-nowrap overflow-x-auto  '>
   {data.tasks.map((elem , idx)=>{
   
  if(elem.active){
    return <AcceptTask key={idx} data={elem}/>
  }
  if(elem.newTask){
    return <NewTask  key={idx} data={elem}/>
  }
  if(elem.completed){
    return <CompeleteTask  key={idx} data={elem}/>
  }
  if(elem.failed){
    return <FailedTask  key={idx} data={elem}/>
  }
   })}
     
     

   </div>
  )
}

export default TaskList