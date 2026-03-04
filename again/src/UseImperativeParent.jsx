import React from 'react'
import { useRef } from 'react'
import UseImperativeChild from './UseImperativeChild'

const UseImperativeParent = () => {

    const childRef=useRef()

  return (
    <div>
        <UseImperativeChild ref={childRef}/>
        <button onClick={()=>childRef.current.handleFocus()}>focus</button>
        <button onClick={()=>childRef.current.handleClear()}>clear</button>
    </div>
  )
}

export default UseImperativeParent