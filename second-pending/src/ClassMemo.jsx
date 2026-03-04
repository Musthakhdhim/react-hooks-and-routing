import React, { Component, PureComponent } from 'react'

export default class ClassMemo extends PureComponent {

    componentDidUpdate(){
        console.log("child rerendered");
        
    }
  render() {
    return (
      <div>{this.props.name}</div>
    )
  }
}
