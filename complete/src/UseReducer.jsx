import React, { useReducer, useState } from 'react'


const ACTIONS={
    INCREMENT:"increment",
    DECREMENT:'decrement'
}

function reducer(state, action){
    switch(action.type){
        case ACTIONS.INCREMENT:
            return {count:state.count+1}

        case ACTIONS.DECREMENT:
            return {count:state.count-1}
    }

    return state
}

const UseReducer = () => {
    // const [count, setCount]=useState(0)
    const [state, dispatch]=useReducer(reducer, {count:0})

    function increment(){
        // setCount(prev=>prev+1)
        dispatch({type:ACTIONS.INCREMENT})
    }

    function decrement(){
        // setCount(prev=>prev-1)
        dispatch({type:ACTIONS.DECREMENT})
    }
  return (
    <div>
        <button onClick={decrement}>-</button>
        {state.count}
        <button onClick={increment}>+</button>
    </div>
  )
}

export default UseReducer