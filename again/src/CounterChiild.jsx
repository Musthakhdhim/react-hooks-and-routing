import React from 'react'
import { useMyContext } from './CounterEx'


const CounterChiild = () => {

    const count=useMyContext()
  return (
    <div>
        {count}
    </div>
  )
}

export default CounterChiild