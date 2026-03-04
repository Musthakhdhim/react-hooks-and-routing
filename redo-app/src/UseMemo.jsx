import React, { useEffect, useMemo, useState } from 'react'

const UseMemo = () => {

    const [number, setNumber]=useState(0)

    const [theme, settheme]=useState(false)

    // const double=useMemo(()=>{
    //     return doubleNumber(number)
    // },[number])

    const double=doubleNumber(number)

    // const themeStyle=useMemo(()=>{
    //     return {
    //         backgroundColor:theme?"black":"white",
    //         color:theme?"white":"black"
    //     }
    // },[theme])

    const themeStyle={
        backgroundColor:theme?"black":"white",
            color:theme?"white":"black"
    }

    useEffect(()=>{
        console.log("theme changed");
        
    },[themeStyle])

  return (
    <div>
        <input type="number" onChange={e=>setNumber(parseInt(e.target.value))} value={number}/>
        <div>{number} double is {double}</div>
        <button onClick={()=>settheme(prev=>!prev)}>toggle theme</button>
        <div style={themeStyle}>theme</div>
    </div>
  )
}

function doubleNumber(number){
    for(let i=0;i<1000000000;i++){

    }

    return number*2;
}

export default UseMemo