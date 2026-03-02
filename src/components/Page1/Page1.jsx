import React from 'react'
import Navbar from './navbar'
import Center from './Center'

const Page1 = (props) => {

  return (
    <div className='min-h-screen flex flex-col'>
      <Navbar />
      <Center items = {props.items}/>
    </div>
  )
}

export default Page1
