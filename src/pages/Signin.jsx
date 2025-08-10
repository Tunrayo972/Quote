import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify'
//import Dashboard from './Dashboard'
//import 'react-toastify/dist/ReactToastify.css'



const Signin = () => {
  const [email,setemail] = useState('')
  const [pass,setpass] = useState('')
  const navigate = useNavigate()

  const Login = () => {
    let user = JSON.parse(localStorage.getItem('userDetails')) ||[]
    // Find user with matching email and password
    const found = user.find(
      (user) => user.email === email && user.pass === pass)
      if (found){
        console.log(found)
        toast.success("Login successfully")
        localStorage.setItem('loggedInUser', JSON.stringify(found));
        setTimeout(() => navigate('/dashboard'), 1500)
      }else{
        toast.error("Invalid email and password")
      }
// className='mx-auto shadow-lg p-5 mt-5 w-50 mt-md-none'
  }
  return (
    <>
       <div className='bg-body-tertiary'>
         <div className='container-fluid col-lg-6 col-10 mx-auto mt-lg-5 mt-3 p-lg-4 p-2 shadow rounded-3'>
            <h1 className='text-center text-success'>Sign-in</h1>
            <input type="email" placeholder='Email' name='email'className='form-control my-2 w-100 my-lg-3 shadow-none' value={email}
            onChange={(e)=>{setemail(e.target.value)}}/>
            <input type="password" placeholder='Password' name='Password'className='form-control my-2 w-100 my-lg-3 shadow-none'value={pass}
            onChange={(e)=>{setpass(e.target.value)}}/>
            <button className='form-control my-2 btn btn-success' onClick={Login}>Log in</button>
            <p >Don't have an Account yet? <Link to ='/'>Create an Account.</Link></p>
        </div>
       </div>
        <ToastContainer/>
    </>
    
  )
}

export default Signin
