import React from 'react';

export default function Avatar({image, isNew}) {
  return (
    <div className='avatar'>
      <img src={image}
           className='photo'
           alt="Profile"
       />
      {isNew && <span className='new'>New</span> }
    </div>
  );
}
