//controlled
import React, { useState } from 'react'

const ContvsUncont = () => {
    const [name, setName]=useState('')

  return (
    <div>
        <input type="text" onChange={e=>setName(e.target.value)} value={name}/>
        <p>{name}</p>
    </div>
  )
}

export default ContvsUncont


//uncontrolled
// import React, { useRef } from 'react'

// const ContvsUncont = () => {

//     const nameRef=useRef()
//     function handleSubmit(){
//         console.log(nameRef.current.value);
        
//     }
    
//   return (
//     <div>
//         <input type="text" ref={nameRef}/>
//         <button onClick={handleSubmit}>click</button>
//     </div>
//   )
// }

// export default ContvsUncont