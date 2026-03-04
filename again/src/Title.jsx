import React from 'react'
import { useState } from 'react'
import WithHoverAnim from './WithHoverAnim'

const Title = ({name}) => {

    
  return (
    <div>
        <h1>this is a title {name}</h1>
    </div>
  )
}

const TitleWithHoverAnim=WithHoverAnim(Title)
export default TitleWithHoverAnim