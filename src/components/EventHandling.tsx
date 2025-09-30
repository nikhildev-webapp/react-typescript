// import React from 'react'

import { useState } from "react"

const EventHandling = () => {
    const [count, setCount] = useState(0);
    
    const increment = () => {
        setCount(count+1)
    }

    const decrement = () => {
        setCount(count-1)
    }

    const reset = () => {
        setCount(0)
    }
    return (
      <>
            <h4>Count :{count}</h4>
            <button onClick={increment} className="btn btn-primary">Increment</button>
            <button onClick={decrement} className="btn btn-success">Decrement</button>
            <button onClick={reset} className="btn btn-danger">Reset</button>
      </>
  )
}

export default EventHandling