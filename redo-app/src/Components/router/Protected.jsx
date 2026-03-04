import React from 'react'
import Books from './Books'
import About from './About'
import Home from './Home'
import { Navigate } from 'react-router-dom'

const Protected = ({Children}) => {
    const isAuth=false
  
    if(!isAuth){
        return(
            <Navigate to='/' replace/>
        )
    }
    return Children
}

export default Protected