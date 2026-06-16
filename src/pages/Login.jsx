import React, { useState } from 'react'

const Login = () => {
  const [currentState , setCurrentState] = useState("Login");
  const onSubmit = (e) => {
    e.preventDefault();
  }
  return (
      <form className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800' onSubmit={onSubmit}>
        <div className="inline-flex items-center gap-2 mb-2 mt-10">
          <p className='text-3xl font-bold'>{currentState}</p>
          <hr className='border-none h-[1.5px] w-8 bg-gray-800'/>
        </div>
        {currentState === "Login" ? "" :<input type="text" className='w-full px-3 py-2 border border-gray-800' placeholder='Name' required/>}
        <input type="text" className='w-full px-3 py-2 border border-gray-800' placeholder='Email'required />
        <input type="password" className='w-full px-3 py-2 border border-gray-800' placeholder='Password' required/>
        <div className="w-full flex justify-between text-sm mt-[-8px]">
          <p className='cursor-pointer'>Forgot Password ? </p>
          {
            currentState === "Login" ? <p className='cursor-pointer' onClick={() => setCurrentState("Sign Up")}>Don't have an account ?</p> : <p className='cursor-pointer' onClick={() => setCurrentState("Login")}>Already have an account ?</p>
          }
        </div>
        <button type='submit' className='w-full bg-gray-800 text-white py-2 rounded-md hover:bg-gray-700 transition duration-300 cursor-pointer' >
          {currentState === "Login" ? "Login" : "Sign Up"}
        </button>
      </form>
  )
}

export default Login