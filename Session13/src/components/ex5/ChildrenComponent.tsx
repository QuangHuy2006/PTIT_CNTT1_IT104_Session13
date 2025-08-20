import { Component } from 'react'
interface Product {
    id: number;
    name: string;
    price: number;
    quantity: number;
}
interface User{
    user: Product;
}
export default class ChildrenComponent extends Component<User> {
  render() {
    const {user} = this.props;
    return (
      <div style={{display: "flex", flexDirection: "column"}}>
        <h2>Dữ liệu trong component con:</h2>
        <span>id: {user.id}</span>
        <span>name: {user.name}</span>
        <span>price: {user.price} đ</span>
        <span>quantity: {user.quantity}</span>
      </div>
    )
  }
}
