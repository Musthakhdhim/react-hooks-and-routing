import React, {  createContext, useContext } from 'react'

const ParentContext=createContext()

export function useValue(){
    return useContext(ParentContext)
}

const ContextParent = ({children}) => {
    const name='musthak'
  return <ParentContext.Provider value={name}>
    {children}
  </ParentContext.Provider>
}

export default ContextParent