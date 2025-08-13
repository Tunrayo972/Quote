import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {ToastContainer,toast} from 'react-toastify'
//import 'react-toastify/dist/ReactToastify.css'

const Signup = () => {
    const [ fname,setfname] = useState('')
    const [lname ,setlname] = useState('')
    const [ email,setemail] = useState('')
    const [pass ,setpass] = useState('')
    const [cpass,setcpass] = useState('') 
    const navigate = useNavigate()
    
    const signup = () => {
      const emailRegex = /^[A-Za-z]{1,}[0-9]{0,}[@][g]{1}[m]{1}[a]{1}[i]{1}[l][.][c]{1}[o]{1}[m]{1}$/
      const Copass = /^[A-Za-z0-9]{8,}$/
        if(fname=== "" || lname=== "" || email === "" ||pass==="" || cpass === ""){
            toast.error("Input can't be empty")
        }else if(!Copass.test(pass)){
          toast.error("Password must contain atleast 8 characters,contain an upper and lower letter and a number")
        }else if(pass !== cpass){
                toast.error("Confirm your password")
        }else if(!emailRegex.test(email)){
          toast.error("please,enter a valid email address")
        }
        else{
          let users = JSON.parse(localStorage.getItem('userDetails')) || []
        // Check if email already exists
        const exists = users.some(user => user.email === email)
        if (exists) {
            toast.error("Account already exist")
        }
        else {
            let details = {fname,lname,email,pass,cpass}
            console.log(details)
            let users = JSON.parse(localStorage.getItem('userDetails')) ||[]
            users.push(details)
            localStorage.setItem('userDetails',JSON.stringify(users))
            toast.success("Register Successfully")
           // localStorage.setItem('userDetails', JSON.stringify(details))
            //navigate('/signin')
            setTimeout(() => navigate('/signin'), 1500) // Wait for toast, then navigate
        }
    }
  }

  return (
    <>
      <div className='container-fluid col-lg-6 col-10 mx-auto mt-lg-5 mt-3 p-lg-4 p-2 shadow rounded-3'>
        <h1 className='text-center text-success' >Create An Account</h1>
        <input type="text" name='fName' placeholder='First Name' className='form-control my-2 w-100 my-lg-3 shadow-none' value={fname}
        onChange={(e)=>{setfname(e.target.value)}}/>

        <input type="text" name='LName' placeholder='Last Name' className='form-control my-2 w-100 my-lg-3 shadow-none'value={lname}
        onChange={(e)=>{setlname(e.target.value)}}/>

        <input type="email" name='email' placeholder='Email'className='form-control my-2 w-100 my-lg-3 shadow-none' value={email}
        onChange={(e)=>{setemail(e.target.value)}} required/>

        <input type="password" name='password' placeholder='Password' className='form-control my-2 w-100 my-lg-3 shadow-none'value={pass}
        onChange={(e)=>{setpass(e.target.value)}}/>
        
        <input type="password" name='cpassword' placeholder='Confirm Password' className='form-control my-2 w-100 my-lg-3 shadow-none' value={cpass}
        onChange={(e)=>{setcpass(e.target.value)}}/>

        <button className='form-control my-2 btn btn-success' onClick={signup}>Submit</button>
        <p>Already have an account? <Link to='/signin'>Go to Signin. </Link></p>
      </div>
      <ToastContainer /> 
    </>
  )
}

export default Signup
