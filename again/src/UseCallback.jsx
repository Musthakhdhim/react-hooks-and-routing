import React from 'react'
import { useCallback } from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const UseCallback = () => {

    const [name, setName] = useState('')
    const [number, setNumber] = useState(0)

    const getNumeber = useCallback(() => {
        return [number, number + 1, number + 2]
    },[number])
    return (
        <div>
            <input type="text" value={name} onChange={e => setName(e.target.value)} />
            <input type="number" value={number} onChange={e => setNumber(parseInt(e.target.value))} />

            <ChildCallback getNumeber={getNumeber} />
        </div>
    )
}

export default UseCallback


const ChildCallback = ({ getNumeber }) => {

    useEffect(() => {
        console.log("rerendered");

    },[getNumeber])

    return (
        <div>
            {getNumeber().map(num => {
                return <li>{num}</li>
            })}
        </div>
    )
}