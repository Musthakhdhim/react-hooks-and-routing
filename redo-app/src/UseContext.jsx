import React, { createContext, useContext, useState } from 'react'


const Context=createContext()

export function useMyContext() {
    return useContext(Context)
}

const UseContext = ({children}) => {

    const [number, setNumber]=useState(0)
    const [theme, setTheme]=useState(false)

    const themeStyle={
        backgroundColor:theme?"black":"white",
        color:theme?"white":"black"
    }

  return (
    <Context.Provider value={{number, theme, setTheme}}>
        <input type="number" onChange={e=>setNumber(parseInt(e.target.value))} value={number}/>

        
        <br />
        {children}
    </Context.Provider>
  )
}

export default UseContext