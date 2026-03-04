import React, { Component } from 'react'
import { PureComponent } from 'react';

export default class ReactMemoClass extends PureComponent {

    componentDidUpdate(){
        console.log("updated");
    }

  render() {
    return (
      <div>
        memo {this.props.count}
      </div>
    )
  }
}
