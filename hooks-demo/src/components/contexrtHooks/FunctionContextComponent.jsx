
import { useTheme, useToggleTheme } from './ThemeContext'

const FunctionContextComponent = () => {
    
    const darkTheme=useTheme()
    const themeToggle=useToggleTheme()
    
    const themeStyle={
        backgroundColor:darkTheme?"#333":"#CCC",
        color:darkTheme?"#CCC":"#333"
    }
    
    return (
        <div>
        <button onClick={themeToggle}>Click me</button>
        <div style={themeStyle}>
            Functional component
        </div>
    </div>
  )
}

export default FunctionContextComponent


// import { useContext } from "react"
// import { ThemeContext, ToggleContext } from "./ThemeContext"

// const darkTheme=useContext(ThemeContext)
// const themeToggle=useContext(ToggleContext)


























// import React, { useContext } from 'react'
// import { useTheme, useThemeUpdate } from './ThemeContext'



// const FunctionContextComponent = () => {

//     const darkTheme = useTheme()
//     const toggleTheme = useThemeUpdate()


//     const themeStyle = {
//         backgroundColor: darkTheme ? "#333" : "#CCC",
//         color: darkTheme ? "#CCC" : "#333"
//     }
//     return (
//         <>
//             <button onClick={toggleTheme}>toggle theme</button>

//             <div style={themeStyle}>
//                 Function theme
//             </div>
//         </>
//     )
// }

// export default FunctionContextComponent