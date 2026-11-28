import React, { Component } from 'react';

export default class Title extends Component {
  render(){
    return (
      <React.Fragment>
        {this.props.title}
      </React.Fragment>
    );
  }
}