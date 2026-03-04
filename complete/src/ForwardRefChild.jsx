import React, { useRef } from 'react'

const ForwardRefChild = React.forwardRef((props, ref) => {

    return (
        <div>
            <input type="text" ref={ref}/>
            hello
        </div>
    )
})

export default ForwardRefChild