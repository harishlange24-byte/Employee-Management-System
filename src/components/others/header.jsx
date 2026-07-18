import React, { useState } from 'react'

const Header = (props) => {
 /* const [username, setUserName] = useState('')
  if(!data){
    setUserName('Admin')
  }else{
    setUserName(data.firstName)
  }*/
 const logOutUser =()=>{
  localStorage.setItem('loggedInUser','')
  props.changeUser('')
  //window.location.reload()
 }
  return (
    <div className='flex items-end  justify-between px-10 py-4 bg-[linear-gradient(to_right,#051f20,#0B2B26,#163832,#235347,#BEB69B,#DAF1DE)] shadow-2xl '>
      <h1 className='text-white px-2 font-bold text-lg'>Hello <br/> username 👋</h1>
      <h1 onClick={logOutUser} className='bg-green-950 px-4 py-2 rounded-2xl font-bold shadow-2xl text-white'>Log Out</h1>
      
    </div>
  )
}

export default Header