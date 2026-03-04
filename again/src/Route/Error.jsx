import React from 'react'
import { useNavigate, useRouteError } from 'react-router-dom'

const Error = () => {
    const error=useRouteError()
    const navigate=useNavigate()
  return (
    <div>
        <h1>some error occured</h1>
        <p>{error.message}</p>
        <button onClick={()=>navigate('/')}>Home</button>
    </div>
  )
}

export default Error