import React from 'react'
import Child from './Child';
import { useState } from 'react';

const Parent = () => {
    const [value, setValue]=useState('')

    function sendData(input){
        console.log(input);
        setValue(input)
        
    }
  return (
    <div>
        <Child sendData={sendData}/>
        parent {value}
    </div>
  )
}

export default Parent