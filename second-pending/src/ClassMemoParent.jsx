import React, { useState } from 'react'
import ClassMemo from './ClassMemo'

const ClassMemoParent = () => {

    const [name, setName]=useState('')
  return (
    <div>
        <input type="text"  onChange={e=>setName(e.target.value)} value={name}/>
        <ClassMemo name={"musthak"}/>
    </div>
  )
}

export default ClassMemoParent