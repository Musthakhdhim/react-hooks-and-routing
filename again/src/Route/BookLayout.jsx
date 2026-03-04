import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const BookLayout = () => {
    return (
        <div>
            <h1>Hello world</h1>
            <ul>
                <li><Link to='/books/1'>Book1</Link></li>
                <li><Link to='/books/2'>Book2</Link></li>
            </ul>

            <Outlet />
        </div>
    )
}

export default BookLayout