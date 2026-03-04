import React, { useEffect } from 'react'

const List = ({getItems}) => {


    useEffect(()=>{
        console.log("rerendered");
        
    },[getItems])
  return (
    <div>
        <ul>
            {getItems().map(item=>{
                return (
                    <li key={item}>{item}</li>
                )
            })}
        </ul>
    </div>
  )
}

export default List