import React from 'react'
import LazyLoader, { LazyComp } from './LazyLoader'
import { useState } from 'react'
import { Suspense } from 'react'


const Comp=React.lazy(()=>import("./LazyLoader").then(module=>({
    default:module.LazyComp}
)))

const Lazy = () => {

    const [show, setShow]=useState(false)

    function handleSubmit(){
        
        setShow(true)
    }

  return (
    <div>
        {show && 
        <Suspense fallback={<h1>Loaindg...</h1>}>
            <Comp/>
        </Suspense>
        }
        <button onClick={handleSubmit}>Click me</button>
        <button onClick={()=>{
            const promise=import("./LazyLoader")
            promise.then((mod)=>{
                console.log(mod.default);
                console.log(mod.print());
                
                
            })
        }}>Click me</button>
    </div>
  )
}

export default Lazy