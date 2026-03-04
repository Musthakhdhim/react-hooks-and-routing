import React, { Component, PureComponent } from 'react'

export default class ReactMemoClass extends PureComponent {

componentDidUpdate(){
    console.log("re rendered");
    
}
  render() {
    return (
      <div>
        hi {this.props.value}
      </div>
    )
  }
}
