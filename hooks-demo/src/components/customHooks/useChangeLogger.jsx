import React, { useEffect } from 'react'

const useChangeLogger = (value) => {

    useEffect(()=>{
        console.log(value);
        
    },[value])

  return (
    <div></div>
  )
}

export default useChangeLogger