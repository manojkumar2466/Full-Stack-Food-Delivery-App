import React from 'react'
import {  Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar/Sidebar'
import Menubar from './components/Menubar/Menubar'
import AddFood from './pages/AddFood/AddFood'
import ListFood from './pages/ListFood/ListFood'
import Orders from './pages/Orders/Orders'
import { useState } from 'react'
import { ToastContainer } from 'react-toastify';

const App = () => {

  const [sidebarVisibilty, setSidebarVisibilty] = useState(true);

  const toggleSidebar=()=>{
    setSidebarVisibilty(!sidebarVisibilty);
  }

  
  return (
     <div className="d-flex" id="wrapper">
            <Sidebar sidebarVisibilty={sidebarVisibilty}/>
            <div id="page-content-wrapper">
      
              <Menubar toggleSidebar={toggleSidebar}/>  
                  <ToastContainer />
                <div className="container-fluid">

                    <Routes>
                        <Route path='/add' element={<AddFood />} />
                        <Route path='/list' element={<ListFood />} />
                        <Route path='/order' element={<Orders />} />
                        <Route path='/' element={<ListFood />} />
                    </Routes>
                    
                </div>
            </div>
        </div>
  )
}

export default App
