import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './page/Home'
import Collection from './page/collection'
import About from './page/about'
import Contact from './page/contact'
import Product from './page/product'
import Cart from './page/cart'
import Login from './page/Login'
import PlaceOrder from './page/placeOrder'
import Orders from './page/orders'

const App = () => {
  return (
    <div className='bg-black text-white min-h-screen px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/collection' element={<Collection />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/product/:productId' element={<Product />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/login' element={<Login />} />
        <Route path='/place-order' element={<PlaceOrder />} />
        <Route path='/orders' element={<Orders />} />
      </Routes>
    </div>
  )
}

export default App