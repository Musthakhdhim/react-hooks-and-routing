import React, { useEffect } from 'react'

const MemoChild = ({count}) => {

    useEffect(()=>{
        console.log("child rerendered");
        
    })
  return (
    <div>
        <h1>Hello from child</h1>
    </div>
  )
}

export default React.memo(MemoChild)