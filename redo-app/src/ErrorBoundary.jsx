import React from "react"

class ErrorBoundary extends React.Component{

    constructor(props){
        state={
            hasError:false
        }

        this.state={
            fullname:'',
            lastname:''
        }

        this.inputOne=React.createRef()
    }


    static getDerivedStateFromError(error){
        return {
            hasError:true
        }
    }

    componentDidCatch(error,errorInfo){
        console.log(error, errorInfo);
        
    }

    render(){
        if (this.state.hasError){
            return this.props.fallback
        }

        return this.props.children
    }
}

export default ErrorBoundary