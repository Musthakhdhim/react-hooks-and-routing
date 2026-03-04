import React, { useEffect, useLayoutEffect, useState } from 'react'

const userIds = [1, 2]

const UseLayoutEffect = () => {

    const [userId, setUserId] = useState(userIds[0])
    const [isAdmin, setIsAdmin] = useState(true)

    let now=performance.now()
    while(performance.now()-now<200){}

    useLayoutEffect(() => {
        setIsAdmin(userId === userIds[0])
    }, [userId])

    const handleChange = () => {
        const otherId = userIds.find((id) => id !== userId)
        setUserId(otherId)
    }
    return (
        <div>
            <p>userID: {userId}</p>
            <p>admin:{isAdmin ? "true" : "false"}</p>
            <button onClick={handleChange}>Submit</button>
        </div>
    )
}

export default UseLayoutEffect