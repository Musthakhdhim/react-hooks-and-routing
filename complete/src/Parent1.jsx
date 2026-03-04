import React from 'react'
import Child1 from './Child1';

const Parent1 = () => {

function getData(input){
    console.log(input);
    
}
  return (
    <div>
        <Child1 getData={getData}/>
    </div>
  )
}

export default Parent1