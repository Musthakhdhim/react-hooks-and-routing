
import React, { useEffect } from 'react'

const Throttle = () => {

    function throttleEx(fn, delay){
        let lastcall=0

        return (...args)=>{
            const now=Date.now()

            if(now-lastcall>=delay){
                fn(...args)
                lastcall=now
            }
        }
    }

    useEffect(()=>{
        const handlescroll=throttleEx(()=>{
            console.log("event triggered");
            
        },1000)

        window.addEventListener("scroll",handlescroll)

        return ()=>{
            window.removeEventListener("scroll",handlescroll)
        }
    },[])

  return (
    <div>
        <div style={{height:"200vh"}}>scroll me</div>
    </div>
  )
}

export default Throttle





































// import React from 'react'
// import { useEffect } from 'react'

// const Throttle = () => {

//     function throttleEx(fn, delay) {
//         let lastcall = 0

//         return function (...args) {
//             const now = Date.now()

//             if (now - lastcall >= delay) {
//                 lastcall = now
//                 fn(...args)
//             }
//         }
//     }

//     useEffect(() => {
//         const handleScroll = throttleEx(() => {
//             console.log("scroll event triggered");

//         }, 1000)

//         window.addEventListener("scroll", handleScroll)

//         return () => {
//             window.removeEventListener("scroll", handleScroll)
//         }
//     }, [])

//     return (
//         <div>
//             return <div style={{ height: "200vh" }}>Scroll Me</div>;
//         </div>
//     )
// }

// export default Throttle