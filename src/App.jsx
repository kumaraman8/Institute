import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Header from './components/Header/Header'
import Navbar from './components/Navbar/Navbar'
import AnnouncementBar from './components/AnnouncementBar/AnnouncementBar'
import HeroSlider from './components/Hero/HeroSlider'

// import './App.css'

function App() {

  return (
    <>
      <Header/>
      <Navbar/>
      <AnnouncementBar/>
      <HeroSlider/>
    </>
  )
}

export default App
