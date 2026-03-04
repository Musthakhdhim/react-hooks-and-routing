import React, { useContext } from 'react'
import { Context, useNumberContext } from '../UseContext'

const ValueObtain = () => {

    // const {number}=useContext(Context)

    const {number, theme, setTheme}=useNumberContext()

    const themeStyle={
        backgroundColor:theme?"black":"white",
        color:theme?"white":"black"
    }
  return (
    <div>
        {number}

        <div style={themeStyle}>theme</div>
    </div>
  )
}

export default ValueObtain