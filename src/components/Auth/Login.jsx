    import React, { useState } from 'react'
    
    const Login = ({handleLogin}) => {
      
      const [email,setEmail] = useState('');
      const [password,setPassword] = useState('');

      
      function submitHandler(e){
        e.preventDefault()
        console.log("Name : ",email);
        console.log("Password : ",password);
        handleLogin(email,password)
        
        setEmail("");
        setPassword("");
    }
      
      return (
        
        <div className='h-screen bg-gray-400  flex justify-center  items-center bg-[linear-gradient(-50deg,#22c55e,#f59e0b,#facc15,#ec4899,#8b5cf6,#3b82f6)] 
            bg-[length:400%_400%] animate-gradient ' >
            <div  className= ' bg-white p-10 shadow-2xl rounded-2xl '>
                <form  onSubmit={(e)=>{
                  submitHandler(e);
                }}
                 className='flex flex-col gap-3 '>
                    <input 
                    value={email}
                    onChange={(e)=>{
                      setEmail(e.target.value)
                      
                    }}
                    type='email'
                     placeholder='Enter Email'
                    className='outline-none px-4 py-2 border-2 border-gray-400 rounded-2xl
                     focus:border-2 focus:border-gray-800'
                      required/>

                    <input 
                     value={password}
                    onChange={(e)=>{
                      setPassword(e.target.value)
                     
                    }}
                    type='password'
                     placeholder='Enter password' 
                    className= 'outline-none px-4 py-2 border-2 border-gray-400 rounded-2xl
                     focus:border-2 focus:border-gray-800'
                    required/>

                    <button
                    className='bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-purple-500 hover:to-pink-500 rounded-2xl text-white px-4 py-2 mt-2  hover:scale-105  transition-all duration-300 '
                    type='submit'>Log in</button>

                     
                </form>
            </div>
        </div>
      )
    }
    
    export default Login