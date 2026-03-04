import React, { useEffect, useState } from 'react'
import Child from './Child';

const Parent = () => {

    const [value, setValue]=useState('')

    const getData=(data)=>{
        console.log(data);
        setValue(data)
        
    }


  return (
    <div>
        hi {value}
        <Child getData={getData}/>
    </div>
  )
}

export default Parent