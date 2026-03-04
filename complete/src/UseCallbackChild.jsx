import React, { useEffect } from 'react';

const UseCallbackChild = ({ getItems }) => {

    useEffect(()=>{
        console.log("child rerendered");
        
    },[getItems])
    return (
        <div>
            <ul>
                {getItems().map((num, index) => (
                    <li key={index}>{num}</li>
                ))}
            </ul>
        </div>
    )
}

export default UseCallbackChild;