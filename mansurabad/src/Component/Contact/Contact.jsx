import React, { useState } from 'react'
import './Contact.css'
import msgicon from '../../assets/msgicon.png' // Adjust the path as necessary
import emailicon1 from '../../assets/emailicon1.png' // Adjust the path as necessary
import phoneicon1 from '../../assets/phoneicon1.png' // Adjust the path as necessary
import locationicon1 from '../../assets/locationicon1.png' // Adjust the path as necessary
// import white_arrow from '../../assets/white_arrow.png' // Adjust the path as necessary      
const Contact = () => {
    const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "ae738992-1eae-412d-bb4c-bef90e5ade60");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };
  return (
    <div className='contact'>
      
        <div className="contact-col">
            <h3> Send me message <img src={msgicon} alt="" /></h3>
            <p>Feel free to reach Lorem ipsum dolor sit amet, consectetur adipisicing elit. Obcaecati fugiat animi quas nemo pariatur provident placeat non fuga. Dolores rerum impedit perspiciatis alias voluptatum dolorem rem.</p>
            <ul>
                <li><img src={emailicon1} alt=''/>contact@venakt.dev</li>
                <li><img src={phoneicon1} alt=''/>contact number:+121 5648218</li>
                <li><img src={locationicon1} alt=''/>luton lu1 1223  england, uk</li>
            </ul>

        </div>
        <div className="contact-col">
            <form onSubmit={onSubmit}>
                <label>your name</label>
                <input type="text"  name='name' placeholder='enter your name' required/>
                  <label>Phone number</label>
                  <input type="tel"name='phone' placeholder='enter your mobile number' required />
                  <label> write your messeage</label>
                  <textarea name="message" rows="6" placeholder='write your message here' required></textarea>
                    <button className='btn dark-btn'> submit now </button>
            </form>
            <span> {result}</span>

        </div>
    </div>
  )
}



export default Contact
