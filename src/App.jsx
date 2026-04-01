import { useState } from 'react'

import './App.css'
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { Outlet, Link } from "react-router-dom";
import { IoHomeSharp } from "react-icons/io5";


function App() {

  return (
    <>
    <Navbar />
   
    
    <div className="main-content">
        <Outlet />
      </div> 
      
  <Link
        to="/"
        className="btn backHomeIcon rounded-circle position-fixed bottom-0 end-0 my-3 me-2"
      >
        <IoHomeSharp size={22} />
      </Link>
  
    <Footer/>
    
    </>
  )
}

export default App
