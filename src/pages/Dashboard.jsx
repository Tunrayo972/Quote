import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast, ToastContainer } from 'react-toastify'
//import downloadLogo from '../assets/hamburger.png'

const Dashboard = () => {
const [quote, setQuote] = useState("")
const [author, setAuthor]=useState("")
const [error,setError] = useState("")
  const url = "https://dummyjson.com/quotes/random"
  const getQuote = () => {
  axios.get(url)
      .then((response) => {
        setQuote(response.data.quote);
        setAuthor(response.data.author);
      })
      .catch((err) => setError(`failed to fetch quote:${err.message}`)
      )
}
useEffect(()=>{getQuote();
},[])

  const navigate = useNavigate()
  const logout = () => {
    setTimeout(() => navigate('/'), 1500)
    toast.success("log out successfully")
  }

  const user = JSON.parse(localStorage.getItem('loggedInUser'));
  console.log(user)

  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary shadow">
        <div className="container-fluid d-flex justify-content-between align-items-center">
          <div>
            <button className='border rounded-5 p-2' onClick={logout}>Log out</button>
          </div>
          {/* Bootstrap Navbar Toggler */}
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
            aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          {/* Collapsible Navbar Links */}
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link active" aria-current="page" href="#">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">About</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">Services</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">Contact</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <div>,
        <h1 className='text-center'>Welcome  , {user ? user.fname : ''}</h1>
      </div>
      
      <div style={{padding:"15px",textAlign:"center"}}> 
        <h3>Quote of the day</h3>
        {error && <p style={{color:'red'}}>{error}</p>}
        <p>{quote}</p>
        <p>{author}</p>
        <button onClick={getQuote}>New Quote</button>
      </div>
      <ToastContainer />
    </>
  )
}

export default Dashboard