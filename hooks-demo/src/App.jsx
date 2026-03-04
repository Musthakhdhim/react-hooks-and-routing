
//usecontezt again tryouts

// import FunctionContextComponent from './components/contexrtHooks/FunctionContextComponent'
// import { ThemeProvider } from './components/contexrtHooks/ThemeContext'

// const App = () => {
//   return (
//     <div>
//       <ThemeProvider>
//         <FunctionContextComponent/>
//       </ThemeProvider>
//     </div>
//   )
// }

// export default App




//usecontext api --oriingla


// import FunctionContextComponent from './components/contexrtHooks/FunctionContextComponent'
// import { ThemeProvider } from './components/contexrtHooks/ThemeContext'


// const App = () => {
  
//   return (
//     <div>
//       <ThemeProvider>
//         <FunctionContextComponent/>
//       </ThemeProvider>
//     </div>
//   )
// }

// export default App

//===============================================
//cusomt hooks
// import React, { useState } from 'react'
// import useChangeLogger from './components/customHooks/useChangeLogger'
// import useLocalMemory from './components/customHooks/useLocalMemory'

// const App = () => {

//   // const [name, setName]=useState("")
//   const [name, setName]=useLocalMemory("name","")
//   useChangeLogger(name)

//   return (
//     <div>
//       <input
//        type="text"
//        value={name} 
//        onChange={(e)=>setName(e.target.value)}/>
//     </div>
//   )
// }

// export default App


//========================================================
//useMemo
// import React, { useCallback, useEffect, useMemo, useState } from 'react'
// import List from './components/useMemoDemo/List'

// const App = () => {

//   const [number, setNumber]=useState(1)
//   const [dark,setDark]=useState(false)

//   const doubleNumber=useMemo(()=>(
//     slowFunction(number)
//   ),[number])

//   const theme=useMemo(()=>{
//     return{
//       backgroundColor:dark?"#333":"#fff",
//       color:dark?"#fff":"#333"
//     }
//   },[dark])

//   useEffect(()=>{
//     console.log("theme changed");
    
//   },[theme])

//   return (
//     <div style={theme}>
//       <input type="number" value={number}
//       onChange={(e)=>setNumber(parseInt(e.target.value))}/>

//       <button onClick={()=>setDark(prev=>!prev)}>Toggle theme</button>
//       <div style={theme}>{doubleNumber}</div>
//     </div>
//   )
// }

// function slowFunction(num){
//   console.log("calling low function");
//   for(let i=0;i<=10000000;i++){

//   }
//   return num*2;
  
// }

// export default App


//=============================================
//useCallback
// import React, { useCallback, useState } from 'react'
// import List from './components/useMemoDemo/List'

// const App = () => {

//   const [number, setNumber]=useState(1)
//   const [dark,setDark]=useState(false)

//   const getItems=useCallback(()=>{
//     return [number, number+1,number+2]
//   },[number])

//   const theme={
//     backgroundColor:dark?"#333":"#fff",
//     color:dark?"#fff":"#333"
//   }

//   return (
//     <div style={theme}>
//       <input type="number" value={number}
//       onChange={(e)=>setNumber(parseInt(e.target.value))}/>

//       <button onClick={()=>setDark(prev=>!prev)}>Toggle theme</button>
//       <List getItems={getItems}/>
//     </div>
//   )
// }

// export default App



//usecontext demo
// import ComponentA from "./components/useContextDemo/ComponentA"
// const App = () => {
//   return (
//     <div>
//       <ComponentA/>
//     </div>
//   )
// }

// export default App

//useref
// function App(){

//   const inputRef=useRef(null)

//   console.log(inputRef);
  

//   useEffect(()=>{
//     console.log("rerendered");
//     console.log(inputRef);
    
    
//   })

//   // function onClick(){
//   //   ref.current++;
//   //   console.log(ref.current);
    
//   // }

//   function onClick(){
//     inputRef.current.style.backgroundColor="green"
//   }

//   return(
//     <>
//       <button onClick={onClick}>Add</button>
//       <input type="text" ref={inputRef}/>
//     </>
//   )
// }

// ====================================
// function App(){

//   const [height, setHeight]=useState(window.innerHeight);
//   const [width,setWidth]=useState(window.innerWidth)

// useEffect(()=>{
//   window.addEventListener("resize",changeSize)
//   console.log("changed");

//   return ()=>{
//     window.removeEventListener("resize",changeSize)
//     console.log("removed");
    
//   }
// },[])

//   function changeSize(){
//     setHeight(window.innerHeight)
//     setWidth(window.innerWidth)
//   }
  
//   return(
//     <>
//       <p>height: {height}</p>
//       <p>width: {width}</p>
//     </>
//   )
// }

// use state example
// function App() {
//   // const [count, setCount] = useState(0)

//   const [data, setData]=useState({count:0, theme:"red"})

//   const count=data.count;
//   const theme=data.theme

//   function increment(){
//     setData(prev=>({
//       ...prev,
//       count:prev.count+1
//     }))
//   }

//   function decrement(){
//     setData(prev=>({
//       ...prev,
//       count:prev.count-1
//     })
//     )
//   }


//   // const increment=()=>{
//   //   // setCount((prev)=>prev+1)
//   //   // setCount(count+1)
//   //   // setCount(count+1)
//   //   setCount(prev=>prev+1)
//   //   // setCount(prev=>prev+1)
//   // }

//   // const decrement=()=>{
//   //   setCount(prev=>prev-1)
//   // }


//   return(
//     <div>
//       <button onClick={decrement}>-</button>
//       <span>{count}{theme}</span>
//       <button onClick={increment}>+</button>
//     </div>
//   )
// }

