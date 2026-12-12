import React from 'react'
import { assets } from '../assets/assets'

const Hero = () => {
  return (
    <div className='flex flex-col sm:flex-row items-center border border-gray-700'>
      {/* Hero left side */}
      <div className='w-full sm:w-1/2 flex items-center justify-center px-8 sm:px-12 py-12 sm:py-0'>
        <div className='text-white space-y-4'>
          <div className='flex items-center gap-3'>
            <p className='w-8 md:w-12 h-0.5 bg-white'></p>
            <p className='font-medium text-base md:text-lg tracking-wider'>OUR BESTSELLERS</p>
          </div>

          <h1 className='text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight'>
            Latest Arrivals
          </h1>

          <div className='flex items-center gap-3 pt-1'>
            <p className='font-semibold text-base md:text-lg tracking-wider'>SHOP NOW</p>
            <p className='w-8 md:w-12 h-0.5 bg-white'></p>
          </div>
        </div>

        
      </div>

      {/* Hero right side */}
      <img className='w-full sm:w-1/2 max-h-125 object-cover object-top' src={assets.hero_img} alt="" />
    </div>
  )
}

export default Hero