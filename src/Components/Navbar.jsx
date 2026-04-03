import React from "react";
import { Link } from 'react-router-dom'
import NavIcon from '../assets/navicon.jpeg'
import MenuIcon from '../assets/menu.svg'

const Navbar = () => {
  return (
    <div className="navbar">
      <img src={NavIcon} alt="navicon" />
      <div className="rightNavbar">
        <Link to="/user/login" className="signin-link">Sign In</Link>
        <img src={MenuIcon} alt="menu" />
      </div>
    </div>
  );
};

export default Navbar;
