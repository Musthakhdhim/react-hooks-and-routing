import React, { Suspense, useState } from 'react'

const Comp=React.lazy(()=>import("./LazyLoadComp"))

const CallLazyLoad = () => {

    const [mod, setMod]=useState()

    const [show, setShow]=useState(false)

    function handleClick(){
        const promise=import("./LazyLoad")

        promise.then((mod)=>{
            console.log(mod.default);
            console.log(mod.print());
            
        })
    }

  return (
    <div>
        {show && <Suspense fallback={<h1>Loading...</h1>}>
            <Comp/>
            </Suspense>}
        <button onClick={()=>setShow(true)}>Click comp</button>
        <button onClick={handleClick}>click me</button>
    </div>
  )
}

export default CallLazyLoad