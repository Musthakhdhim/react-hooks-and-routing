import React, { useState } from 'react'
import WithHoverAnim from './WithHoverAnim'

const Para = () => {
  
    return (
      <div>
          <p
          >this is a simple para</p>
      </div>
    )
}

export default Para

export const ParaWithHoverAnim=WithHoverAnim(Para)