import React, { useEffect } from 'react'

const useCustomLogger = (value) => {

    useEffect(()=>{
        console.log(value);
        
    },[value])
}

export default useCustomLogger