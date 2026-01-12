import { useState } from 'react'
import './App.css'

function App() {
  return (
    <>
      <div className='header-div pt-7 pb-7'>
        <h1 className='text-white font-serif font-bold text-2xl'>The Daily Reels</h1>
        <div className='move-to-parts'>
          <button className='about' href='#aboutSection'>About</button>
          <button className='categories' href='#categoriesSection'>Categories</button>
          <button className='contactUs' href='#contactUsSection'>Contact Us</button>
        </div>
        <div className='header-right-button'>
          <button className='signUp'>Sign Up</button>
          <button className='signIn'>Sign In</button>
        </div>
      </div>

      <div className='hero-section'>
        <div></div>
        <div></div>
      </div>

      <div id='categoriesSection' className='categories-section'></div>
      <div id='aboutSection' className='about-section'></div>
      <div id='contactUsSection' className='contactUs-section'></div>
    </>
  )
}

export default App
