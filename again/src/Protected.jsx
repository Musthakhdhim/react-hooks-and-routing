import React from 'react'
import Home from './Route/Home';
import Throttle from './Throttle';
import { Navigate } from 'react-router-dom';

const Protected = ({children}) => {

    const isAuth=false;
  
    if(!isAuth){
        return <Navigate to={"/"}/>
    }

    return children
}

export default Protected