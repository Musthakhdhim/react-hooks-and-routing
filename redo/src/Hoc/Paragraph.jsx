import React, { useState } from 'react'
import WithMouseAnim from './WithMouseAnim'

const Paragraph = () => {
  
    return (
      <div>
          <p>this is the paragraph that i have written </p>
      </div>
    )
}

export default Paragraph

export const ParagraphWithMouseAnim=WithMouseAnim(Paragraph)