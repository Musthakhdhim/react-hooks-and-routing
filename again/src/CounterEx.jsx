import React, { createContext, useContext, useState } from 'react'


const MyContext=createContext()

const CounterEx = ({children}) => {
    const [count, setCount]=useState(0)
  return (
    <div>
        <input type="number" value={count} onChange={e=>setCount(Number(e.target.value))}/>

        <MyContext.Provider value={count}>{children}</MyContext.Provider>
    </div>
  )
}

export function useMyContext(){
    return useContext(MyContext)
}

export default CounterEx