import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'

const CustomHooks = (name, initialValue) => {

    const [data, setData]=useState(()=>{
        return name ?localStorage.getItem(name):initialValue;
    })

    useEffect(()=>{
        localStorage.setItem(name, data)
    },[data])
  return (
    [data, setData]
  )
}

export default CustomHooks


export const useLogger=(value)=>{
    console.log(value);
    
}