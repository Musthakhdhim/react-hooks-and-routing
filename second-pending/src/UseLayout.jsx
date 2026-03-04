import React, { useEffect, useLayoutEffect, useRef } from 'react'

const UseLayout = () => {

    const inputRef=useRef()

    const now=performance.now()

    while(performance.now()-now<200){

    }

    useLayoutEffect(()=>{
        inputRef.current.style.backgroundColor="green"
    },[])

  return (
    <div>
        <input style={{backgroundColor:"red"}} type="text" ref={inputRef}/>
    </div>
  )
}

export default UseLayout