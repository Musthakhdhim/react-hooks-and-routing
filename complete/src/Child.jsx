import React, { useEffect, useState } from 'react'

const Child = ({getData}) => {

    const [name, setName]=useState('')

    useEffect(()=>{
        getData(name)
    },[name])

  return (
    <div>
        <input type="text" onChange={e=>setName(e.target.value)} value={name}/>
    </div>
  )
}

export default Child