import React, { createContext, useContext, useState } from 'react'


export const Context=createContext()

export function useNumberContext(){
  return useContext(Context)
}


const UseContext = ({children}) => {

    const [number, setNumber]=useState(0)
    const [theme, setTheme]=useState(false)


  return (
    <div>

      <button onClick={()=>setTheme(prev=> !prev)}>change theme</button>
        <input type="number" onChange={s=>setNumber(parseInt(s.target.value))} value={number}/>

    <Context.Provider value={{number, theme, setTheme}}>
            {children}
        </Context.Provider>
    </div>
  )
}

export default UseContext