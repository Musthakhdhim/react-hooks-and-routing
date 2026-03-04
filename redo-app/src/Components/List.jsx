import React, { useEffect } from 'react'

const List = ({sendName}) => {


    useEffect(()=>{
        console.log("re rendered");
        
    },[sendName])

  return (
    <div>
        <h1>Child component</h1>
        <div>{sendName()}</div>
    </div>
  )
}

export default List