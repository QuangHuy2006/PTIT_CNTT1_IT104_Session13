import { Component } from "react";
interface Name {
  childname: string;
}

export default class RenderName extends Component<Name> {
  render() {
    const {childname} = this.props;
    return (
        <h1>Họ và tên bên component con: {childname}</h1>
    );
  }
}
