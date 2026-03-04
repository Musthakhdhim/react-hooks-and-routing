import React from 'react'
import { useState } from 'react'
import CustomHooks, { useLogger } from './CustomHooks'

const MyHook = () => {

    const [name, setName] = CustomHooks("name",'')

    useLogger(name)

    return (
        <div>
            <input type="text" value={name} onChange={e => setName(e.target.value)} />

        </div>
    )
}

export default MyHook