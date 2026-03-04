import React from 'react'
import CustomHooks from './CustomHooks'

const UseCustomHook = () => {

    const [name, setName]=CustomHooks("name","")
  return (
    <div>
        <input type="text" onChange={e=>setName(e.target.value)}  value={name}/>
    </div>
  )
}

export default UseCustomHook