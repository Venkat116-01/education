import React from 'react'
import './One.css' // Assuming you have a CSS file for styling
import arrow1 from '../../assets/arrow1.png'; // Adjust the path as necessary
const One = () => {
  return (
    <div className='One container'>
        <div className="one-text">
          <h1>Welcome to Mansurabad</h1>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. At beatae voluptatem dolorem aspernatur omnis laborum, ducimus iure assumenda quaerat asperiores!
          </p>
          <button className='btn'>Learn More <img src={arrow1} alt="" /></button>
            
        </div>
        
        </div>
  )
}

export default One
// import React from 'react'
// import './One.css'
// import arrow1 from '../../assets/dark_arrow1.png'; // Corrected path

// const One = () => {
//   return (
//     <div className='One container'>
//         <div className="one-text">
//           <h1>Welcome to Mansurabad</h1>
//           <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. At beatae voluptatem dolorem aspernatur omnis laborum, ducimus iure assumenda quaerat asperiores!
//           </p>
//           <button className='btn'>Learn More <img src={arrow1} alt="" /></button>
//         </div>
//     </div>
//   )
// }

// export default One