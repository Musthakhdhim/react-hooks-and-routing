import React from 'react'
import { useMemo } from 'react'
import { useState } from 'react'

const UseMemo = () => {

    const [name, setName] = useState('')
    const [number, setNumber] = useState(0)

    const double=useMemo(()=>{
        return doubleNumber(number)
    },[number])
    return (
        <div>
            <input type="text" value={name} onChange={e => setName(e.target.value)} />
            <input type="number" value={number} onChange={e => setNumber(parseInt(e.target.value))} />
            {number} double is {double}
        </div>
    )
}

function doubleNumber(num){

    console.log("hello");

    for(let i=0;i<10000000;i++){

    }
    
    return num*2;
}

export default UseMemo