import React, { useState } from 'react';
import './counter.scss';

const Counter: React.FC = () => {
  const [count, setCount] = useState<number>(0);
  const [isChanging, setIsChanging] = useState(false);

  const increment = () => {
    setCount(prev => prev + 1);
    triggerAnimation();
  };

  const decrement = () => {
    setCount(prev => prev - 1);
    triggerAnimation();
  };

  const reset = () => {
    setCount(0);
    triggerAnimation();
  };

  const triggerAnimation = () => {
    setIsChanging(true);
    setTimeout(() => setIsChanging(false), 500);
  };

  return (
    <div className='counter'>
      <h2>КОСМОТРИП</h2>
      
      <div className={`counter-display ${isChanging ? 'count-changing' : ''}`}>
        <span className='count'>{count}</span>
      </div>
      
      <div className='counter-buttons'>
        <button className='btn btn-decrement' onClick={decrement}>
          <span> - </span>
        </button>

        <button className='btn btn-reset' onClick={reset}>
          <span> сброс </span>
        </button>

        <button className='btn btn-increment' onClick={increment}>
          <span> + </span>
        </button>

        <p className='counter-messege'> 
          {count === 0 && 'начинаем'}
          {count > 0 && `ОРБИТАЛЬНЫЙ УРОВЕНЬ: ${count}`} 
          {count < 0 && 'отрицательное'}
        </p>
      </div>
    </div>
  );
};

export default Counter;