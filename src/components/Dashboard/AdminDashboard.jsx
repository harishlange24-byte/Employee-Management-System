import React from 'react'
import Header from '../others/header'
import CreateTask from '../others/CreateTask'
import AllTask from '../others/AllTask'

const AdminDashboard = (props) => {
  return (
    <div className='h-full w-full p-7 bg-[linear-gradient(-45deg,#3F0817,#8F0B13,#EFDFC5,#252B2B,#4C4F54)]'>
       <Header changeUser={props.changeUser}/>
      <CreateTask/>
     <AllTask/>
    </div>
  )
}

export default AdminDashboard