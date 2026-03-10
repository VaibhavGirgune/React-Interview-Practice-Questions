import React, { useState } from 'react'


function index() {
    const [count, setCount] = useState(0);

    const increment = () => {
        setCount(count + 1)
    }
    const decrement = () => {
        if(count === 0){
            alert("Counter is already 0")
            return
        }
        setCount(count - 1)
    }
    
  return (
    <div>
        <h1>Counter</h1>
        <p>{count}</p>
        <button onClick={increment} style={{marginRight: "10px"}}>Increment</button>
        <button onClick={decrement}>Decrement</button>
    </div>
  )
}

export default index