import React, { useEffect } from 'react'

const useLogger = (value) => {

    useEffect(()=>{
        console.log(value);

    },[value])
  return (
    <></>
  )
}

export default useLogger