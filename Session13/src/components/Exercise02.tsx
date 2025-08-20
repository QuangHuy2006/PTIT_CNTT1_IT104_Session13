import React, { Component } from 'react'
interface Info{
    id: number;
    name: string;
    dateOfBirth: Date;
    address: string;
}

export default class Exercise02 extends Component<object, Info>  {
    constructor(props: object){
        super(props);
        this.state = {
            id: 1,
            name: "Tôn Phạm Quang Huy",
            dateOfBirth: new Date("2006-04-09"),
            address: "Unknown",
        }
    }
  render() {
    return (
      <div style= {{display: "flex", flexDirection: "column"}}>
        <h2>Thông tin cá nhân</h2>
        <span>id: {this.state.id}</span>
        <span>name: {this.state.name}</span>
        <span>date of birth: {this.state.dateOfBirth.toLocaleDateString("vi-VN")}</span>
        <span>address: {this.state.address}</span>
      </div>
    )
  }
}
