import React, { useImperativeHandle, useRef } from 'react'

const UseImperative = React.forwardRef((props, ref) => {
    const inputRef = useRef()

    useImperativeHandle(
        ref,
        ()=>({
            focusInput(){
             inputRef.current.focus()
            },
            onClear(){
                inputRef.current.value=""
            }
        })
    )
return (
    <div>
        <input type="text" ref={inputRef} />
    </div>
)
})

export default UseImperative