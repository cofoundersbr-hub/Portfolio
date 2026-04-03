import React from "react";
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className="navbar">
      <img src="\src\assets\navicon.jpeg" alt="navicon" />
      <div className="rightNavbar">
        <Link to="/user/login" className="signin-link">Sign In</Link>
        <img src="./src/assets/menu.svg" alt="menu" />
      </div>
    </div>
  );
};

export default Navbar;
