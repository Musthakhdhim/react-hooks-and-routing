import React, { useEffect, useState } from 'react'

const Debounce = () => {

    const [name, setName]=useState('')
    const [bounce, setBounce]=useState('')

    useEffect(()=>{
        const timer=setTimeout(() => {
            setBounce(name)
        }, 1000);

        return ()=>{
            clearInterval(timer)
        }
    },[name])

    useEffect(()=>{
        console.log(name);
        
    },[bounce])

  return (
    <div>
        <input type="text" onChange={e=>setName(e.target.value)}/>
    </div>
  )
}

export default Debounce
































// import React from 'react'
// import { useEffect } from 'react'
// import { useState } from 'react'

// const Debounce = () => {

//     const [name, setName]=useState('')
//     const [bounce, setBounce]=useState('')

//     useEffect(()=>{
//         const timer=setTimeout(()=>{
//             setBounce(name)
//         },500)

//         return ()=>{
//             clearInterval(timer)
//         }
//     },[name])

//     useEffect(()=>{
//         console.log(name);
        
//     },[bounce])

//   return (
//     <div>
//         <input type="text" onChange={e=>setName(e.target.value)} />
//         {name}
//     </div>
//   )
// }

// export default Debounce