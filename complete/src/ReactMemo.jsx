import React, { useEffect } from 'react'

const ReactMemo = ({value}) => {

    useEffect(()=>{
        console.log("hello from child");
        
    })
  return (
    <div>
        hello from child {value}
    </div>
  )
}

export default React.memo(ReactMemo)