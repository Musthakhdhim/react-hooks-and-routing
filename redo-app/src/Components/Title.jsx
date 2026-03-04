import React, { useState } from 'react'
import WithHoverAnim from './WithHoverAnim'

const Title = ({value}) => {
    
    
  return (
    <div>
        <h1
        >hello musthak {value}</h1>
    </div>
  )
}

export default Title

export const TitleWithHoverAnim=WithHoverAnim(Title)