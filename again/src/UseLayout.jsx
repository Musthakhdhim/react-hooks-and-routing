import React from 'react'
import { useLayoutEffect } from 'react'
import { useRef } from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const UseLayout = () => {

    const inputRef=useRef()

    const now=performance.now()

    while(performance.now()-now<200){}

    useLayoutEffect(()=>{
        inputRef.current.style.backgroundColor="red"

    },[]
    )

  return (
    <div>
        <input style={{backgroundColor:"green"}} type="text"  ref={inputRef} />
    </div>
  )
}

export default UseLayout