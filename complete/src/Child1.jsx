import React, { useState } from 'react'

const Child1 = ({getData}) => {

    const [name, setName]=useState('')

    getData(name)
  return (
    <div>
        <input type="text" value={name} onChange={e=>setName(e.target.value)}/>
    </div>
  )
}

export default Child1