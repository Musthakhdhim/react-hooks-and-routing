import React, { useCallback, useState } from 'react'
import UseCallbackChild from './UseCallbackChild'

const UseCallback = () => {

    const [name, setName]=useState('')
    const [number, setNumber] =useState(0)

    const getItems =useCallback(()=>{
        return [number, number+1, number+2]
    } ,[number])

  return (
    <div>
        <input type="text"  onChange={e=>setName(e.target.value)} value={name}/>
        <input type="number"  onChange={e=>setNumber(parseInt(e.target.value))} value={number}/>

        <UseCallbackChild getItems={getItems }/>
    </div>
  )
}

export default UseCallback