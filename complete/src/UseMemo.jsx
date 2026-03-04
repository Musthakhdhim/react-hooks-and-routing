import React, { useMemo, useState } from 'react'

const UseMemo = () => {

    const [num, setNum]=useState(0)
    const [count, setCount]=useState(0)

    const double=useMemo(()=>slowFunction(num), [num])

  return (
    <div>
        <input type="number" onChange={e=>setCount(parseInt(e.target.value))} value={count}/>
        <input type="number" onChange={e=>setNum(parseInt(e.target.value))} value={num}/>
        {double} copunt:{count}
    </div>
  )
}

function slowFunction(num){
    console.log("slow function called");
    
    for(let i=0;i<10000000;i++){}

    return num*2
}

export default UseMemo