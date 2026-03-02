import React from 'react'
import LeftCenter from './leftCenter'
import RightCenter from './rightCenter'


const Center = (props) => {
  return (
    <div className="flex flex-col md:flex-row w-full">
      <LeftCenter />
      <RightCenter items = {props.items}/>
    </div>
  )
}

export default Center