import React from 'react'
import { useRef } from 'react'
import ForwardChild from './ForwardChild'

const ForwardRef = () => {

    const childRef=useRef()
function handleFocus(){
    childRef.current.focus()
}
  return (
    <div>
        <ForwardChild ref={childRef}/>
        <button onClick={handleFocus}>click me</button>
    </div>
  )
}

export default ForwardRef