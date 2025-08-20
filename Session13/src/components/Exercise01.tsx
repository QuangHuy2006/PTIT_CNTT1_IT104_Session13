import { Component } from "react";
interface Name {
  name: string;
}

export default class RenderName extends Component<object, Name> {
  constructor(props: object) {
    super(props);
    this.state = {
      name: "Tôn Phạm Quang Huy",
    };
  }
  render() {
    return (
      <div>
        <h1>Họ và tên: {this.state.name}</h1>
      </div>
    );
  }
}
