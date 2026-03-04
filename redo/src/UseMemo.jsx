import React, { useEffect, useMemo, useState } from 'react'

const UseMemo = () => {

    const [number, setNumber]=useState(0)
    const [count, setCount]=useState(0)
    const [dark, setDark]=useState(false)
    // const num=useMemo(()=>(
    //     doubleNumber(number)
    // ),[number])

    const num=doubleNumber(number)

    const themeStyle=useMemo(()=>(
        {
        backgroundColor:dark?"black":"white",
        color:dark?"white":"black"
    }
    ),[dark])

    useEffect(()=>{
        console.log("theme chanfged");
        
    },[themeStyle])

  return (
    <div>
        <button onClick={()=>setDark(prev=>!prev)}>theme chenge</button>

        <div style={themeStyle}>{number}</div>

        <input type="number" onChange={(e)=>setCount(e.target.value)} value={count}/>

        <input type="number" onChange={(e)=>setNumber(e.target.value)} value={number}/>
        {number} double is 
        <p>{num}</p>
    </div>
  )
}

function doubleNumber(number){

    for(let i=0;i<10000000;i++){}
    
    return number*2;
}

export default UseMemo