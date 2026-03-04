import React from 'react'
import { forwardRef } from 'react'

const ForwardChild = forwardRef((props, ref) => {
    return (
        <div>
            <input type="text" ref={ref}/>
        </div>
    )
})

export default ForwardChild