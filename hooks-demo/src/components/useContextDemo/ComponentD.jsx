import React, { useContext } from 'react'
import { UserContext } from './componentA'

const ComponentD = () => {

  const user=useContext(UserContext)

  return (
    <div className='box'>
      <h1>ComponentD</h1>
      <h3>{`bye ${user}`}</h3>
    </div>
  )
}

export default ComponentD