import React from 'react';
import ImageCard from './ImageCard.jsx';

const RightCenter = ({ items }) => {

  return (
    <div className="flex flex-col md:flex-row w-full gap-8 mt-5 px-4 md:px-20 overflow-auto">
      {items.map(item => (
        <ImageCard key={item.id} label={item.label} image={item.image} description={item.description}/>
      ))}
    </div>
  );
};

export default RightCenter;
