import React, { useEffect, useState } from 'react'

const CustomHooks = (data, initialValue) => {

    const [name, setName]=useState(()=>{
        return data?localStorage.getItem(data):initialValue
    })

    useEffect(()=>{
        localStorage.setItem(data, name)
    },[name])
  return [name, setName]
  
}

export default CustomHooks