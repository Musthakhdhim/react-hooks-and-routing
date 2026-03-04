import React from 'react'
import useCustomHooks from './CustomHooks'
import useCustomLogger from './CustomLogger'

const UseCustom = () => {

    const [value, setValue]=useCustomHooks("name","")
    useCustomLogger(value)

  return (
    <div>
        <input type="text" onChange={e=>setValue(e.target.value)} value={value}/>
        {value}
    </div>
  )
}

export default UseCustom