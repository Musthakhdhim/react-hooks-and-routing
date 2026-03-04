import React, { useCallback, useState } from 'react'
import List from './Components/List'

const UseCallback = () => {

    const [name, setName]=useState('')

    const [theme, settheme]=useState(false)

    const sendName=useCallback(()=>{
        return "hello "+name
    },[name])

    const themeStyle={
        backgroundColor:theme?"black":"white",
        color:theme?"white":"black"
    }
  return (
    <div>
        <input type="text" onChange={e=>setName(e.target.value)} value={name}/>
        <button onClick={e=> settheme(prev=>!prev)}>toggle theme</button>
        <div style={themeStyle}>hjasid</div>
<br />
        <List sendName={sendName}/>
    </div>
  )
}

export default UseCallback