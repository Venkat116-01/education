import React from 'react'
import Navbar from './Component/Navbar/Navbar'
import One from './Component/One/One'
import Program from './Component/Programs/Program'
import Title from './Component/Title/Title'
import About from './Component/About/About'
import Campus from './Component/Campus/Campus'
import Testimonials from './Component/Testimonials/Testimonials'
import Contact from './Component/Contact/Contact'
import Footer from './Component/Footer/Footer'


const App = () => {
  return (
    <div>
      {/* <h1 style={{ fontFamily: 'Outfit, sans-serif', textAlign: 'center' }}>Welcome to Mansurabad</h1> */}
      <Navbar />
      <One />
      <div className="container"> 
        <Title subTitle='Our programs' Title='What We Offer'/>
      <Program />
      <About/>
       <Title subTitle='Gallery' Title='Campus Photos'/>
       <Campus/>
       <Title subTitle='Testimonial' Title='what Studet say'/>
       <Testimonials/>
       <Title subTitle='contact us ' Title='Get in Touch'/>
       <Contact/>
       <Footer/>
       
    </div>


    </div>
  )
}

export default App
