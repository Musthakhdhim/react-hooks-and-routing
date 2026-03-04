import React from 'react'
import { useState } from 'react'

const Child = ({sendData}) => {

    const [name, setName]=useState('')

    sendData(name)
  return (
    <div>
        <input type="text" value={name} onChange={e=>setName(e.target.value)}/>
    </div>
  )
}

export default Child