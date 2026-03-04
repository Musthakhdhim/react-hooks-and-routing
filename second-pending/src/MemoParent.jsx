import React, { useEffect, useState } from 'react'
import MemoChild from './MemoChild'

const MemoParent = () => {

    const [count, setCount]=useState(0)
    useEffect(()=>{
        console.log("parent rerendered");
        
    })

  return (
    <div>
        <MemoChild count={count}/>
        <button onClick={()=>setCount(prev=>prev+1)}>click</button>
    </div>
  )
}

export default MemoParent