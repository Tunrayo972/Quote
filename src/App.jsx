import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Signin from './pages/Signin'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import Notfound from './pages/Notfound'
import './App.css'

const App = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<Signup/>}/>
        <Route path='/signin' element= {<Signin/>}/>
        <Route path='/dashboard' element= {<Dashboard/>} />
        <Route path='*' element= {<Notfound/>}/>
      </Routes>
    </>
  )
}

export default App

