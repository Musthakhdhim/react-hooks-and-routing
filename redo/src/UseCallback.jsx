import React, { useCallback, useState } from 'react'
import List from './callbackExample/List'

const UseCallback = () => {

    const [number, setNumber]=useState(0)

    const [dark, setDark]=useState(false)

    // const getItems=()=>{
    //   return [number, number+1, number+2]
    // }

    const getItems=useCallback(()=>{
      return [number, number+1, number+2]
    },[number])

    const themeStyle={
      backgroundColor:dark?"black":"white",
      color:dark?"white":"black"
    }

  return (
    <div>
      <input type="number" onChange={e=>setNumber(parseInt(e.target.value))} value={number} />
      <button onClick={()=>setDark(prev=>!prev)}>change theme</button>
      <div style={themeStyle}>Theme</div>

      <List getItems={getItems}/>
    </div>
  )
}

export default UseCallback