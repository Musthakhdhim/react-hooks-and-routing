import React, { useRef } from 'react'
import UseImperative from './UseImperative'

const UseImperativeParent = () => {
    const childRef=useRef()
  return (
    
    <div>
        <UseImperative ref={childRef}/>
        <button onClick={()=>childRef.current.focusInput()}>focus</button>
    </div>
  )
}

export default UseImperativeParent