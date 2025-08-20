import "./style.css";
import React, { Component } from 'react'
interface User{
    id: number,
    name: string,
    age: number,
}

export default class Exercise03 extends Component<object, User[]> {
    constructor(props: object){
        super(props);
        this.state = [
            {id: 1, name: "John", age: 30},
            {id: 2, name: "Mary", age: 25},
            {id: 3, name: "Jane", age: 20},
        ];
    }
  render() {
    return (
      <table border = "1px solid black" style={{tableLayout: "fixed", borderCollapse: "collapse"}}>
        <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Age</th>
        </tr>
        {this.state.map(user => 
            <tr>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.age}</td>
            </tr>
        )}
      </table>
    )
  }
}
