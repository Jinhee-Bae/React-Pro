import React from 'react';
import './AppXY.css';

const initialPosition = {x: 0,y: 0};

export default function AppXY() {
  const [postion, setPosition] = React.useState(initialPosition);

  const handleMouseMove = (event) => {
    //const { clientX, clientY } = event;
    //setPosition({ x: event.clientX, y: event.clientY });
    //Can move only horizontally
    //setPosition((pre) => ({ x: event.clientX, y: pre.y })); or
    setPosition((prev) => ({ ...prev, x: event.clientX }));
  }

  console.log('Tracker rendered');

  return (
    <div className='container' onMouseMove={handleMouseMove}>
     <div className='pointer' style={{ transform: `translate(${postion.x}px, ${postion.y}px)` }} onMouseMove={handleMouseMove} ></div>
    </div>
  );
}
