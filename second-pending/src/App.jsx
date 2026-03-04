
import React, { Suspense, useState } from 'react'
import ContvsUncont from './ContvsUncont'
import Parent from './Parent'
import UseLayoutEffect from './UseLayoutEffect'
import UseLayout from './UseLayout'
import MemoParent from './MemoParent'
import ClassMemoParent from './ClassMemoParent'
import ForwardRefParent from './ForwardRefParent'
import UseImperativeParent from './UseImperativeParent'

const LazyComponent=React.lazy(()=>
  //this webpackChunkName won't work in vite, for that we need to configure it in vite.config.js
  import(/*webpackChunkName:"myLazyComponentChunk"*/ "./LazyComponent")
)

const App = () => {

  const [show  ,setShow]=useState(false)

  return (
    <div>
      {/* <button onClick={()=>setShow(prev=>!prev)}>lazy compeontn</button>
      <Suspense fallback={<h1>Component Loading..</h1>}>
        {show && <LazyComponent/>}
      </Suspense> */}
      {/* <ContvsUncont/> */}
      {/* <Parent/> */}
      {/* <UseLayoutEffect/> */}
      {/* <UseLayout/> */}
      {/* <MemoParent/> */}
      {/* <ClassMemoParent/> */}
      {/* <ForwardRefParent/> */}
      <UseImperativeParent/>
    </div>
  )
}

 export default App

// import React, { Suspense, useState } from 'react'

// const App = () => {

//   const [mod, setModule]=useState({})
//   const Comp=mod.default || React.Fragment

//   function loadlazy(){
//     const promise=React.lazy(()=>import('./LazyComponent.jsx'))
//     setModule(promise)
//   }

//   return (
//     <div>
//       <Suspense fallback={<h1>Loading...</h1>}>
//         <Comp/>
//       </Suspense>

//       <button onClick={loadlazy}>component lazy</button>
      
//       <button onClick={()=>{
//         const mod=import("./Lazy.jsx")
//         mod.then((item)=>{
//           console.log(item.default);
//           console.log(item.hello());
          
//         })
        
//       }}>load lazy</button>


//     </div>
//   )
// }

// export default App