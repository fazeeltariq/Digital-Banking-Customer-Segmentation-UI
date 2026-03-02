import React from 'react'
import { MoveUpRight } from 'lucide-react';

const LeftCenter = (props) => {
  return (
    <div className='w-full md:w-1/4 py-3 mt-10 m-10'> 
      <h2 className='text-4xl font-bold'>Prospective Customer Segmentation</h2>

      <p className='text-gray-600 font-semibold py-4 mb-15'>Identify and categorize potential customers based on their financial needs, behavior, and service expectations. <br />This segmentation helps tailor banking solutions that deliver personalized value and improved customer experience.</p>

      <MoveUpRight className='size-14'/>
    </div>
  )
}

export default LeftCenter