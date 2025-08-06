import { useState } from 'react'

import './App.css'
import Home from './Pages/Home'
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Second from './Second';
// import ShopHere from './ShopHere';


import { BrowserRouter, Route, Routes } from 'react-router-dom'
import About from './Pages/About';
// import Shop from './Shops/Shop';
import Shopnow from './Pages/Shopnow';
import YourCart from './Pages/yourCart';
import UserLogin from './Pages/UserLogin';
import Termcon from './Pages/Termcon';
// import Header from './ReusableComponents/Header';



function App() {
  const iceCreams = [
    {
      image: 'https://images.unsplash.com/photo-1589308078055-198a8d14a8f2', // Coconut
      flavor: 'Coconut'
    },
    {
      image: 'https://images.unsplash.com/photo-1590080875631-32c4e7b2c94f', // Chocolate
      flavor: 'Chocolate'
    },
    {
      image: 'https://images.unsplash.com/photo-1520209268518-a8164a36efee', // Strawberry
      flavor: 'Strawberry'
    },
    {
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd', // Corn
      flavor: 'Corn'
    }
  ];



  return (
    <>
    <BrowserRouter>
    <Routes>
      {/* <Header/> */}
       <Route path='/' element={<Home/>}/>
       <Route path='Home' element={<Home/>}/>
      <Route path='Shopnow' element={<Shopnow/>}/>
       <Route path='YourCart' element={<YourCart/>}/>
      <Route path='About' element={<About/>}/>
      <Route path='UserLogin' element={<UserLogin/>}/>
      <Route path='Termcon' element={<Termcon/>}/>
      {/* <Route path='Contact' element={<Contact/>}/>
      <Route path='Loginto' element={<Loginto/>}/>  */}
    </Routes>
    </BrowserRouter>

    </>
  )
}

export default App
