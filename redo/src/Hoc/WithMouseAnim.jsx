import React, { useState } from 'react'

const WithMouseAnim = (WrappedComponent) => {
  return ()=> {

     const [isHover, setIsHover]=useState(false)

    function mouseEnter(){
        setIsHover(true)
    }

    function mouseLeave(){
        setIsHover(false)
    }

    return (
        <div onMouseEnter={mouseEnter} onMouseLeave={mouseLeave} 
        style={{backgroundColor:isHover?"green":""}}>
            <WrappedComponent/>
        </div>
  )
  }
}

export default WithMouseAnim