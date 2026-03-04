import React, { useContext } from 'react'
import { useValue } from './ContextParent'

const ContextChild = () => {

    const name=useValue()

  return (
    <div>
        {name}
    </div>
  )
}

export default ContextChild