import React, { Component } from 'react'

export default class ErrorBoundary extends Component {

    state = {
        hasError: false
    }

    static getDerivedStateFromError(error) {
        return {
            hasError: true
        }
    }

    componentDidCatch(error, errorinfo) {
        console.log("error occured");
    }

    render() {
        return (
            <div>
                <h1>AN ERROR has OCCURED</h1>
            </div>
        )
    }
}

export function ErrorThrower() {
    throw new Error("and error happened")
}