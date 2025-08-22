import React from 'react'   
import './Program.css'; // Assuming you have a CSS file for styling
import program1 from '../../assets/program-1.png'; // Adjust the path as necessary
import program2 from '../../assets/program-2.png'; // Adjust the path as necessary
import program3 from '../../assets/program-3.png'; // Adjust the path as necessary
import programicon1 from '../../assets/programicon1.png'; // Adjust the path as necessary
import programicon2 from '../../assets/programicon2.png'; // Adjust the path as necessary
import programicon3 from '../../assets/programicon3.png'; // Adjust the path as necessary

const Program = () => {
  return (
    <div className='programs'>
        <div className="program">
            <img src={program1} alt="" />
            <div className="caption">
                <img src={programicon1} alt="" />
                <p>Graudation degree</p> 
            </div>
        </div>
         <div className="program" >
            <img src={program2} alt="" />
            <div className="caption">
                <img src={programicon2} alt="" />
                <p>Master degree</p>
            </div>
        </div>
         <div className="program">
            <img src={program3} alt="" />
            <div className="caption">
                <img src={programicon3} alt="" />
                <p>post Graudation</p>
            </div>
        </div>


      
    </div>
  )
}

export default Program
