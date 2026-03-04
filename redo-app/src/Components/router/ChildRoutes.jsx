import React from 'react'
import { Route, Routes } from 'react-router-dom'
import BookLayout from './BookLayout'
import BookList from './BookList'
import Books from './Books'
import NewBook from './NewBook'

const ChildRoutes = () => {
    return (
        <div>
            <Routes>
                <Route path='/books' element={<BookLayout/>}>
                    <Route index element={<BookList />} />
                    <Route path=':id' element={<Books />} />
                    <Route path='new' element={<NewBook />} />
                </Route>
            </Routes>
        </div>
    )
}

export default ChildRoutes