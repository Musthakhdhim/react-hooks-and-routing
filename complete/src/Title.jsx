import React, { useState } from 'react'
import WithHoverAnim from './WithHoverAnim'

const Title = ({value}) => {
    
  return (
    <div>
        <h1 >Hello from title {value}</h1>
    </div>
  )
}

const TitleWithHoverAnim=WithHoverAnim(Title)

export default TitleWithHoverAnim