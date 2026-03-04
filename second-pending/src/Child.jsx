import React, { useState } from 'react'

const Child = ({getValueFromChild}) => {

  const [name, setName]=useState('')

  function handleSubmit(){
    getValueFromChild(name)
  }

  return (
    <div>
      <input type="text" onChange={e=>setName(e.target.value)} value={name}/>
      <button onClick={handleSubmit}>submit</button>
    </div>
  )
}

export default Child