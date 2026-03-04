import React, { useContext } from 'react'
import ComponentD from './ComponentD'
import { UserContext } from './componentA'

const ComponentC = () => {

  const user=useContext(UserContext)
  return (
    <div className='box'>
        <h1>component c</h1>
        <h2>{`Hello again ${user}`}</h2>
        <ComponentD/>
    </div>
  )
}

export default ComponentC