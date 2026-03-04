import React, { useImperativeHandle, useRef } from 'react'

const UseImperativeChild = React.forwardRef((props, ref) => {
    const inputRef=useRef()

    const myRef=useImperativeHandle(ref, ()=>({
        focusInput(){
            inputRef.current.focus()
        },

        clearInput(){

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