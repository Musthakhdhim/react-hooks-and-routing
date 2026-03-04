import React, { useState } from 'react'

const WithHoverAnim = (WrappedComponent) => {
  return (props)=>{

    const [isHover, setIsHover]=useState(false)

    function mouseEnter(){setIsHover(true)}

    function mouseLeave(){setIsHover(false)}
    return (
        <div style={{backgroundColor:isHover?"green":""}}
        onMouseEnter={mouseEnter} onMouseLeave={mouseLeave}>
            <WrappedComponent {...props}/>
        </div>
    )
  }
}

export default WithHoverAnim