import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'

const UseLayout = () => {

    const inputref=useRef()

    const now=performance.now()
    while(performance.now()-now<200){}

    useEffect(()=>{
        inputref.current.style.backgroundColor="green"
    },[])

  return (
    <div>
        <input style={{backgroundColor:"red"}} ref={inputref} type="text" />
    </div>
  )
}

export default UseLayout