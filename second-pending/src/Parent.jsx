import React, { useState } from 'react'
import Child from './Child'

const Parent = () => {

    const [value, setValue]=useState('')

    const getValueFromChild=(inputFromChild)=>{
        setValue(inputFromChild)
    }
  return (
    <div>
        Value:{value}

        <Child getValueFromChild={getValueFromChild}/>
    </div>
  )
}

export default Parent