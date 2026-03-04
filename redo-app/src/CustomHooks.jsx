import React, { useEffect, useState } from 'react'

const useCustomHooks = (place, initialValue) => {

    const [name, setName]=useState(()=>{
        const data=localStorage.getItem(place)
        return data!=null?localStorage.getItem(place):initialValue
    })

    useEffect(()=>{
        localStorage.setItem(place,name)
    },[name])
  return [name, setName]
}

export default useCustomHooks