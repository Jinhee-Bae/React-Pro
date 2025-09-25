import React from 'react';
import './App.css';
import Counter from '../basic/components/Counter';

export default function AppCounter() {
  const [ count, setCount ] = React.useState(0);
  const handelClick = () => setCount((prev) => prev + 1);
  return (
    <div className="container">
      <div className='banner'>
        Total Counter : {count} {count > 10? '🔥 ': '👀'}
      </div>
        <Counter total={count} onClick={handelClick} />
        <Counter total={count} onClick={handelClick} />
    </div>
  );
}
