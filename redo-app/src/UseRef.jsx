import React, { useEffect, useRef, useState } from 'react'

const UseRef = () => {

    const [name, setName]=useState('')

    const prevName=useRef()

    useEffect(()=>{
        prevName.current=name
    })

  return (
    <div>
        <input type="text" onChange={e=>setName(e.target.value)} value={name}/>
        {name}-current , {prevName.current}-previous
    </div>
  )
}

export default UseRef

// import React, { useRef, useState } from 'react'

// const UseRef = () => {

//     const [name, setName]=useState('')
//     const inputRef=useRef()

//     function change(){
//         inputRef.current.focus()
//         inputRef.current.style.backgroundColor="red"
//         inputRef.current.value="musthak"
//     }

//   return (
//     <div>
//         <input ref={inputRef} type="text" value={name}/>
//         <button onClick={change}>click me</button>
//         {name}
//     </div>
//   )
// }

// export default UseRef

// import React, { useEffect, useRef, useState } from 'react'

// const UseRef = () => {

//     const [number, setNumber]=useState(0)
//     // const [count, setCount]=useState(0)

//     const count=useRef(0)

//     useEffect(()=>{
//         count.current=count.current+1
//     })
//   return (
//     <div>
//         <input type="number" onChange={e=>setNumber(parseInt(e.target.value))} value={number}/>
//         {count.current}
//     </div>
//   )
// }

// export default UseRef