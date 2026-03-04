import React from 'react'

const obj={
    name:"musthak",
    age:24
}

export default  obj

export function print(){
    console.log("hello");
    
}

export const LazyComp=()=>{
    return(
        <h1>hello from lazy componetn</h1>
    )
}