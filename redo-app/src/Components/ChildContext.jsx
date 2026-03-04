import React from 'react'
import { useMyContext } from '../UseContext'

const ChildContext = () => {

    const {number, theme,setTheme}=useMyContext()

    const themeStyle={
        backgroundColor:theme?"black":"white",
        color:theme?"white":"black"
    }
  return (
    <div>
        <button onClick={()=>setTheme(prev=>!prev)}>toggle theme</button>
        <div style={themeStyle}>{number}</div>
    </div>
  )
}

export default ChildContext