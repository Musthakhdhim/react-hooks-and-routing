import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import ReactMemoClass from './ReactMemoClass'

const ReactMemo = () => {
    const [name, setName] = useState('')
    const [number, setNumber] = useState(0)

    return (
        <div>
            <input type="text" value={name} onChange={e => setName(e.target.value)} />
            <input type="number" value={number} onChange={e => setNumber(parseInt(e.target.value))} />
            {/* <ReactMemoChild count={number}/> */}
            <ReactMemoClass count={number}/>
        </div>
    )
}

export default ReactMemo

const ReactMemoChild = React.memo(({ count }) => {

    useEffect(() => {
        console.log("rerendered");

    })
    return (
        <div>Hello {count}</div>
    )
})