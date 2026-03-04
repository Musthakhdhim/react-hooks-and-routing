import React from 'react'
import { useState } from 'react'

const WithHoverAnim = (WrappedComponent) => {
  return (props)=>{
    const [isHover, setIsHover]=useState(false)

    function handleEnter(){
        setIsHover(true)
    }

    function handleLeave(){
        setIsHover(false)
    }
    return(
        <div  style={{backgroundColor:isHover?"green":""}} onMouseEnter={handleEnter} onMouseLeave={handleLeave}>
            <WrappedComponent {...props}/>
        </div>
    )
  }
}

export default WithHoverAnim