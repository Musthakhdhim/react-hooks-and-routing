import React, { useRef } from 'react'
import ForwardRefChild from './ForwardRefChild'

const ForwardRefParent = () => {
    const inputRef=useRef()

    function handleFocus(){
        inputRef.current.focus()
    }
  return (
    <div>
        <ForwardRefChild ref={inputRef}/>
        <button onClick={handleFocus}>focus</button>
        hello
    </div>
  )
}

export default ForwardRefParent