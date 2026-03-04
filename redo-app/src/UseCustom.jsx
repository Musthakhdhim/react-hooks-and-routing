import React, { useState } from 'react'
import useCustomHooks from './CustomHooks'
import useLogger from './LoggerHook'

const UseCustom = () => {
    const [value, setValue]=useCustomHooks("name","")
    const [count, setCount]=useState(0)

    useLogger(value)

  return (
    <div>
        <input type="text"  onChange={e=>setValue(e.target.value)} value={value}/>
        <div>{value}</div>
        <input type="number" onChange={e=>setCount(parseInt(e.target.value))} value={count}/>
    </div>
  )
}

export default UseCustom