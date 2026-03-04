import React, { useState } from 'react'
import ReactMemo from './ReactMemo'
import ReactMemoClass from './ReactMemoClass'

const ReactMemoParent = () => {

    const [count, setCount]=useState(0)

  return (
    <div>
        <input type="number" onChange={e=>setCount(parseInt(e.target.value))} value={count}/>
        {count}
        {/* <ReactMemo value={count}/> */}
        <ReactMemoClass value={count}/>
    </div>
  )
}

export default ReactMemoParent