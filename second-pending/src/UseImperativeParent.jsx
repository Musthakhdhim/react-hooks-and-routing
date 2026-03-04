import React, { useRef } from 'react'
import UseImperativeChild from './UseImperativeChild'

const UseImperativeParent = () => {

    const childRef = useRef()


    return (
        <div>
            <UseImperativeChild ref={childRef} />
            <button onClick={() => childRef.current.focusInput()}>focus me</button>
            <button onClick={() => childRef.current.clearInput()}>clerar me</button>

        </div>
    )
}

export default UseImperativeParent