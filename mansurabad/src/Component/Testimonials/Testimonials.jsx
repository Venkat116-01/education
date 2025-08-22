import React, { useRef, useState } from 'react'
import './Testimonials.css'
import nexticon from '../../assets/nexticon.png' // Adjust the path as necessary
import backicon from '../../assets/backicon.png' // Adjust the path as necessary  
import user1 from '../../assets/user1.png' // Adjust the path as necessary
import user2 from '../../assets/user2.png' // Adjust the path as necessary
import user3 from '../../assets/user3.png' // Adjust the path as necessary
import user4 from '../../assets/user4.png' // Adjust the path as necessary
  
// import user_1 from '../../assets/user-1.png' // Adjust the path as necessary
// import user_2 from '../../assets/user-2.png' // Adjust the path as necessary               
// import user_3 from '../../assets/user-2.png' // Adjust the path as necessary               
// import user_4 from '../../assets/user-2.png' // Adjust the path as necessary               

// const Testimonials = () => {
//     const slider = useRef();
//     const [tx, setTx] = useState(0);
//     const slideForward = () => {
//         if (tx < -75) {
//             setTx(tx - 25);
//             slider.current.style.transform = `translateX(-${tx * 100}%)`;
//         } 
//         const slidebackward = () => {
//         if (tx < 0) {
//             setTx(tx + 25);
//             slider.current.style.transform = `translateX(-${tx * 100}%)`;
//         }
    
    
        
//     }
   
        
    
//   return (
//     <div className='testimonials'>
//         <img src={nexticon} alt=""  className='next-btn'  onClick={slideForward}/>
//         <img src={backicon} alt=""  className='back-btn' onClick={slidebackward}/>
//         <div className="slider">
//             <ul useRef={slider}>
//                 <li>
//                     <div className="slide">
//                         <div className="user-info">
//                             <img src={user1} alt="" />
//                             <div>
//                                 <h3>John Doe</h3>
//                                 <p> Edusity,usa</p>
//                                 </div>
                                
//                         </div>

//                     <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim sint similique voluptatum reprehenderit officiis praesentium error quidem aut! Iste, natus
//                        .</p>
//                     </div>
//                 </li>
//                 <li>
//                     <div className="slide">
//                         <div className="user-info">
//                             <img src={user2} alt="" />
//                             <div>
//                                 <h3>Johnny</h3>
//                                 <p> Edusity,usa</p>                          
//                                  </div>
//                         </div>
//                     <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim sint similique voluptatum reprehenderit officiis praesentium error quidem aut! Iste, natus.</p>
//                     </div>
//                 </li>
//                 <li>
//                     <div className="slide">
//                         <div className="user-info">
//                             <img src={user3} alt="" />
//                             <div>
//                                 <h3>Doe lee</h3>
//                                 <p> Edusity,usa</p>                       
//                                  </div>
//                         </div>

//                     <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim sint similique voluptatum reprehenderit officiis praesentium error quidem aut! Iste, natus.</p>
//                     </div>
//                 </li>
//                 <li>
//                     <div className="slide">
//                         <div className="user-info">
//                             <img src={user4} alt="" />
//                             <div>
//                                 <h3>frank</h3>
//                                 <p> Edusity,usa</p>                     
//                             </div>

//                         </div>
//                     <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim sint similique voluptatum reprehenderit officiis praesentium error quidem aut! Iste, natus.</p>
//                     </div>
                
//                 </li>
//             </ul>
//         </div>
        
//     </div>
//   )
// }
// }

// export default Testimonials



// import React, { useRef, useState } from "react";
// import nexticon from "../assets/next.png"; // adjust path
// import backicon from "../assets/back.png"; // adjust path
// import user1 from "../assets/user1.png";
// import user2 from "../assets/user2.png";
// import user3 from "../assets/user3.png";
// import user4 from "../assets/user4.png";
// import "./Testimonials.css";

const Testimonials = () => {
  const slider = useRef();
  const [tx, setTx] = useState(0);

  const slideForward = () => {
    if (tx > -75) {   // prevent going too far
      setTx(prev => {
        const newTx = prev - 25;
        slider.current.style.transform = `translateX(${newTx}%)`;
        return newTx;
      });
    }
  };

  const slideBackward = () => {
    if (tx < 0) {   // prevent going past start
      setTx(prev => {
        const newTx = prev + 25;
        slider.current.style.transform = `translateX(${newTx}%)`;
        return newTx;
      });
    }
  };

  return (
    <div className="testimonials">
      <img src={nexticon} alt="" className="next-btn" onClick={slideForward} />
      <img src={backicon} alt="" className="back-btn" onClick={slideBackward} />
      <div className="slider">
        <ul ref={slider}>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user1} alt="" />
                <div>
                  <h3>John Doe</h3>
                  <p>Edusity, USA</p>
                </div>
              </div>
              <p>
               Lorem ipsum dolor sit, amet consectetur adipisicing elit. Rem quos deleniti illum placeat dicta tempora earum voluptate laborum minus, autem vero fuga ex totam possimus atque neque at.
              </p>
            </div>
          </li>

          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user2} alt="" />
                <div>
                  <h3>Johnny</h3>
                  <p>Edusity, USA</p>
                </div>
              </div>
              <p> Lorem ipsum dolor sit, amet consectetur adipisicing elit. Rem quos deleniti illum placeat dicta tempora earum voluptate laborum minus, autem vero fuga ex totam possimus atque neque at..</p>
            </div>
          </li>

          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user3} alt="" />
                <div>
                  <h3>Doe Lee</h3>
                  <p>Edusity, USA</p>
                </div>
              </div>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit...</p>
            </div>
          </li>

          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user4} alt="" />
                <div>
                  <h3>Frank</h3>
                  <p>Edusity, USA</p>
                </div>
              </div>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit...</p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Testimonials;
