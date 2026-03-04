import React from 'react'
import { useContext } from 'react'
import { createContext } from 'react'

const MyContext=createContext()

export function useMyContext(){
    return useContext(MyContext)
}

const Context = ({children}) => {
  return <MyContext.Provider value={{name:"musthak",age:35}}>{children}</MyContext.Provider>
}

export default Context