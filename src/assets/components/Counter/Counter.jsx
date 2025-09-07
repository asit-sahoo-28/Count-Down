import React, { useState } from 'react'
import "./Counter.css"
const Counter = () => {

    const [count,setCount]=useState(0);
  return (
    <div className='container'>
        <p className='counter-text'>Counter:{count}</p>
        <div className='counter-button'>
            <button className='btn-increment' onClick={()=>setCount(count+1)}>+</button>
            <button className='btn-reset' onClick={()=>setCount(0)}>Reset</button>
            <button className='btn-decremet' onClick={()=>setCount(count-1)}>-</button>
            
        </div>

    </div>
  )
}

export default Counter