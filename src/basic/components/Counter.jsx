import React, { useState } from 'react';

export default function Count({total, onClick}) {
  const [ sum, setSum ] = useState(0);
  return (
    <>
    <div className='counter'>
      <p className='number'>
        {sum} <span className='total'> /{total}</span>
      </p>
      <button
      className='btn'
      onClick={()=> {
        setSum((prev) => prev + 1 );
        onClick();
      }}
     >
        Add +
     </button>
    </div>
    </>
  );
}
