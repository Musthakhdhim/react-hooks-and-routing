
//used to manipulate dom elements
import React, { useRef } from 'react'

const UseRef = () => {

    const refValue=useRef()

    function change(){
        refValue.current.style.backgroundColor="red"
        refValue.current.focus()
    }

  return (
    <div>
        <input type="text" ref={refValue} />
        <button onClick={change}>click me</button>
    </div>
  )
}

export default UseRef


//this is for storing previous values
// import React, { useEffect, useRef, useState } from 'react'

// const UseRef = () => {

//     const [name ,setName]=useState('')

//     const prevname=useRef()

//     useEffect(()=>{
//         prevname.current=name
//     })
//   return (
//     <div>
//         <input type="text" onChange={e=>setName(e.target.value)} value={name}/>
//         my current name is {name} and previous name was {prevname.current}
//     </div>
//   )
// }

// export default UseRef


//example of causing infinite loops
// import React, { useEffect, useRef, useState } from 'react'

// const UseRef = () => {

//     const [number, setNumber]=useState(0)
//     // const [render, setRender]=useState(0)

//     const render=useRef(0)

//     useEffect(()=>{
//         // setRender(prev=>prev+1)
//         render.current=render.current+1    
//     })
//   return (
//     <div>
//         <button onClick={()=>setNumber(num=>num+1)}>change</button>
//         render time {render.current}
//     </div>
//   )
// }

// export default UseRef