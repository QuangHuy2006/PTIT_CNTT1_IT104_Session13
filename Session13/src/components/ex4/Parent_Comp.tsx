import { Component } from "react";
import Child_Comp from "./Children_Comp";
interface ParentName {
  fullname: string;
}

export default class RenderName extends Component<ParentName> {
    render() {
        let {fullname} = this.props;
        fullname = "Tôn Phạm Quang Huy"
    return (
      <div>
        <h1>Họ và tên bên component cha: {fullname}</h1>
        <Child_Comp childname={fullname}></Child_Comp>
      </div>
    );
  }
}