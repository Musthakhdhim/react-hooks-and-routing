import { createContext, useContext, useState } from "react";

export const ThemeContext=createContext()
export const ToggleContext=createContext()

export function useTheme(){
  return useContext(ThemeContext)
}
export function useToggleTheme() {
  return useContext(ToggleContext)
}

export function ThemeProvider({children}){
  
  const [darkTheme, setDarkTheme]=useState(true)
  
  function toggleTheme(){
    setDarkTheme(prev=>!prev)
  }
  
  
  return (
    <ThemeContext.Provider value={darkTheme}>
      <ToggleContext.Provider value={toggleTheme}>
        {children}
      </ToggleContext.Provider>
    </ThemeContext.Provider>
  )
}






























// import { createContext, useContext, useState } from "react";

// const ThemeContext=createContext()
// const ThemeUpdateContext=createContext()

// export function useTheme(){
//   return useContext(ThemeContext)
// }

// export function useThemeUpdate(){
//   return useContext(ThemeUpdateContext)
// }

// export function ThemeProvider({children}){
//     const [darkTheme, setDarkTheme]=useState(true)

//   function toggleTheme(){
//     setDarkTheme(prevTheme=>!prevTheme)
//   }   

//   return(
//     <ThemeContext.Provider value={darkTheme}>
//         <ThemeUpdateContext.Provider value={toggleTheme}>
//             {children}
//         </ThemeUpdateContext.Provider>
//     </ThemeContext.Provider>
//   )
// }