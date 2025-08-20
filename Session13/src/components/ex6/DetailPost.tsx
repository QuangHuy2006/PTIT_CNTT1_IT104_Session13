import { Component } from "react";
interface Post {
  id: number;
  title: string;
  content: string;
  author: string;
}
interface EachPost {
  post: Post[];
}
export default class ChildrenComponent extends Component<EachPost> {
  render() {
    const { post } = this.props;
    return (
      <div style={{ display: "flex", flexDirection: "column" }}>
        <h2>Danh sách bài viết:</h2>
        {post.map((post) => (
          <div style={{display: "flex",flexDirection: "column",borderBottom: "1px solid black",width: "fit-content", padding: "5px" }}>
            <b>Id: {post.id}</b>
            <b>Title: {post.title}</b>
            <b>Content: {post.content}</b>
            <b>Author: {post.author}</b>
          </div>
        ))}
      </div>
    );
  }
}
