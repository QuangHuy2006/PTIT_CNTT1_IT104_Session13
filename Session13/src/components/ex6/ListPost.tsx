import { Component } from "react";
import Child_Comp from "./DetailPost";
interface Post {
  id: number;
  title: string;
  content: string;
  author: string;
}
export default class ParentComponent extends Component<Post> {
  render() {
    const posts = [
      {
        id: 1,
        title: "a",
        content: "a",
        author: "a",
      },
      {
        id: 2,
        title: "b",
        content: "b",
        author: "b",
      },
      {
        id: 3,
        title: "c",
        content: "c",
        author: "c",
      },
    ];
    return <Child_Comp post={posts} />;
  }
}
