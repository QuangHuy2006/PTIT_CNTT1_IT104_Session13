import { Component } from 'react';
import Child_Comp from "./ChildrenComponent";
interface Product {
    id: number;
    name: string;
    price: number;
    quantity: number;
}
export default class ParentComponent extends Component<Product> {
    render() {
    const product = {
        id: 1,
        name: "bưởi năm roi",
        price: 12000,
        quantity: 6,
      }
    return (
        <Child_Comp user={product}/>
    )
  }
}
