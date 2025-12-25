import React from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../../assets/Assets';

const Sidebar = ({sidebarVisibilty}) => {
  return (
    <div className={`border-end bg-white ${sidebarVisibilty?'':'d-none'}`}id="sidebar-wrapper">
        <div className="sidebar-heading border-bottom bg-light">
          <img src={assets.logo} alt="Logo" height={100} width={100}/>
        </div>
        <div className="list-group list-group-flush">
            <Link className="list-group-item list-group-item-action list-group-item-light p-3" to="/add">
            <i><i className="bi bi-plus-circle"></i></i> Add Food</Link>
            <Link className="list-group-item list-group-item-action list-group-item-light p-3" to="/list">
            <i className="bi bi-list-task"></i> List Food</Link>
            <Link className="list-group-item list-group-item-action list-group-item-light p-3" to="/order">
            <i className="bi bi-cart4"></i> Orders</Link>
        </div>
    </div>
  )
}

export default Sidebar
