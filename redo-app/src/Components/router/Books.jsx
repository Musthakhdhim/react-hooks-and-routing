import React from 'react'
import { useOutletContext, useParams } from 'react-router-dom'

const Books = () => {
    const {id}=useParams()

    const {name} =useOutletContext()
  return (
    <div>Books{id} + {name}</div>
  )
}

export default Books