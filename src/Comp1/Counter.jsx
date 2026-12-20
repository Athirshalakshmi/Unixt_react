import React from 'react'
import { useState } from 'react'

const Counter = () => {
   let[count,setcount]=useState(0)

    

function handleIncrement(){
    setcount(count + 1)
     console.log(count);
}
    function handleDecrement(){
    setcount(count - 1)
    console.log(count);

}

  return (
    <div>
        <h1>Counter App{ count }</h1>
        <button onClick={handleIncrement}>Increment</button>
        <button onClick={handleDecrement}>Decrement</button>
    </div>
  )
}

export default Counter;