import React from 'react'
import './About.css'; // Assuming you have a CSS file for styling   ujj
import about from '../../assets/about.png'; // Adjust the path as necessary
import play_icon from '../../assets/play-icon.png'; // Adjust the path as necessary  

const About = () => {
  return (
    <div className='about'>
        <div className="about-left">
            <img src={about} alt="" className='about-img' />
            <img src={play_icon} alt="" className='play-icon' />
        </div>
        <div className="about-right">
            <h3>About College</h3>
            <h2>Lorem ipsum dolor sit amet.</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt quam harum inventore ab repellendus minus debitis consectetur modi rem quis?</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Reprehenderit, nostrum recusandae nulla accusantium quidem autem quaerat similique molestias nobis! Fugit consequuntur facilis ad rem?</p>
        </div>
        </div>
  )
}

export default About