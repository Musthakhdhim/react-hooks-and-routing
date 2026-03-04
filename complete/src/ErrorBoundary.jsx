import React, { Component } from 'react'

export default class ErrorBoundary extends Component {


    state={
        hasError:false
    }

    static getDerivedStateFromError(error){
        return {
            hasError:true
        }
    }

    componentDidCatch(error){
        console.log("erorr happeidn");
        
    }
  render() {
    if(this.state.hasError){
        return <h1>Error</h1>
    
    }
    return this.props.children
  }
}
