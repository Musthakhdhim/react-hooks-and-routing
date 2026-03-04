import React from 'react'
import { useRef } from 'react'
import { useImperativeHandle } from 'react'

const UseImperativeChild = React.forwardRef((props, ref) => {

  const inputRef=useRef()

  useImperativeHandle(ref, ()=>({
    handleFocus(){
      inputRef.current.focus()
    },
    handleClear(){
      inputRef.current.value=""
    }
  }))

  return (
    <div>
      <input type="text" ref={inputRef}/>
    </div>
  )
})

export default UseImperativeChild