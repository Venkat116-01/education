import React, { useEffect, useState, } from 'react'
import './Navbar.css'; // Assuming you have a CSS file for styling
import logov from '../../assets/logov.png'; // Adjust the path as necessary
import { Link } from "react-scroll";

const Navbar = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  useEffect(() => {
    window.addEventListener('scroll', () => {
      window.scrollY > 50 ? setIsDarkMode(true) : setIsDarkMode(false);
    });
  }, []);
  return (

    
    <nav className={`container ${isDarkMode ? 'dark-nav' : ''}`}>
        <img src={logov} alt="" className='logov' />
        <ul>
            <li><Link to="One" smooth={true} offset={-80} duration={500}>Home</Link></li>
            <li><Link to="campus" smooth={true} offset={0} duration={500}>Program</Link></li>
            <li><Link to="testimonial" smooth={true} offset={0} duration={500}>About us</Link></li>
            <li><Link to="contact" smooth={true} offset={0} duration={500}>Campus</Link></li>
            <li><Link to="one" smooth={true} offset={0} duration={500}>Testimonial</Link></li>
            <li> <button className='btn'>contact us</button> </li>
        </ul>
        <ul>
 
</ul>

       

    </nav>
  )
}

export default Navbar
