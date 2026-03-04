import React, { useState } from 'react'

const WithHoverAnim = (WrapperComponent) => {
    return (props) => {

        const [isHover, setIsHover] = useState(false)

        function handleEnter() {
            setIsHover(true)
        }
        
        function handleLeave() {
            setIsHover(false)
        }

        return (
            <div style={{backgroundColor:isHover?"green":""}} onMouseEnter={handleEnter} onMouseLeave={handleLeave}>
                <WrapperComponent {...props}/>
            </div>
        )

    }
}

export default WithHoverAnim