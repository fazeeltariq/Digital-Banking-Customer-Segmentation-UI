import React from 'react'

const Navbar = () => {
  return (
    <div className="flex justify-between items-center shrink-0 px-4 sm:px-5 md:px-10 py-2 sm:py-3 md:py-6 text-sm sm:text-sm md:text-base">
        <button className='bg-black px-5 py-2 text-white rounded-full uppercase font-semibold tracking-widest'>Target Audience</button>
        <button className='bg-gray-300 px-5 py-2 rounded-full uppercase tracking-widest font-semibold'>Digital Banking Platform</button>
    </div>
  )
}

export default Navbar