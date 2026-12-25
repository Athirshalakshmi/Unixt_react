import React, { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);

  function handleIncrement() {
    setCount(count + 1);
    console.log(count);
  }

  function handleDecrement() {
    setCount(count - 1);
    console.log(count);
  }

  return (
    <div>
      <h1>Counter App {count}</h1>
      <h1>WELCOME TO COUNTER APP</h1>
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleDecrement}>Decrement</button>
      
      {count >= 10 ? (
        <p>You have reached the limit</p>
      ) : (
        <p>You are loss</p>
      )}
    </div>
  );
};

export default Counter;
