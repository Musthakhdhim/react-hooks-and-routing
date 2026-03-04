import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const BookLayout = () => {
  return (
    <div>
        <ul>
            <Link to='/books/1'>
                <li>Books1</li>
            </Link>
            <Link to='/books/2'>
                <li>Books2</li>
            </Link>
            <Link to='/books/new'>
                <li>new books</li>
            </Link>
        </ul>
        <Outlet context={{name:"musthak"}}/>
    </div>
  )
}

export default BookLayout