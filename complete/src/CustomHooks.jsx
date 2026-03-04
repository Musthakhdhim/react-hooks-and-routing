import React, { useEffect, useState } from 'react'

const useCustomHooks = (name, initialValue) => {

    const [data, setData]=useState(()=>{
        return name? localStorage.getItem(name):initialValue
    })
    
    useEffect(()=>{
        localStorage.setItem(name, data)
    },[data])
  return [data, setData]
}

export default useCustomHooks