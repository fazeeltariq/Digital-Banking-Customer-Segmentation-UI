import React from 'react';

const ImageCard = ({ image, label, description, index }) => {
  return (
    <div>
      <div className="relative w-full md:w-57.5 lg:w-67.5 h-56 md:h-72 lg:h-110 rounded-3xl overflow-hidden">
        <img
          src={image}
          alt={label}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/40"></div>

        <div className="absolute top-4 left-4 w-7 h-7 bg-white text-black rounded-full flex items-center justify-center text-sm font-semibold z-15">
            {index}
        </div>

        {}
        <div className="absolute inset-0 flex flex-col justify-end p-5 text-white">
          <p className="text-sm leading-snug mb-4">
            {description}
          </p>

          <button className="bg-blue-500 text-white text-sm px-4 py-2 rounded-full w-fit">
            {label}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImageCard;
