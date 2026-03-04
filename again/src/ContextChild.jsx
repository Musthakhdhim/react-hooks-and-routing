import React from 'react'
import { useMyContext } from './Context'

const ContextChild = () => {
    const data=useMyContext()
  return (
    <div>
        Hello {data.name} {data.age}
    </div>
  )
}

export default ContextChild