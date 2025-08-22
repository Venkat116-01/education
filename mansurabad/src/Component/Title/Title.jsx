import React from 'react'
import './Title.css'; // Assuming you have a CSS file for styling   

const Title = ({subTitle,Title}) => {
  return (
    <div className='title'>
        {/* <p>Our programs</p>
        <h2>What we offer</h2> */}
        <p>{subTitle}</p>
        <h2>{Title}</h2>



      
    </div>
  )
}

export default Title
