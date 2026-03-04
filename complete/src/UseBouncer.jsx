import React, { useEffect, useState } from 'react'

function UseBouncer() {

    const [search, setSearch] = useState('')
    const [debounce, setDebounce] = useState('')

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebounce(search)
        }, 500)

        return () => {
            clearTimeout(timer)
        }
    }, [search])

    useEffect(() => {
        if (debounce) {
            console.log("API Call with:", debounce);
        }
    }, [debounce]);
    return (
        <div>
            <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
        </div>
    )
}

export default UseBouncer