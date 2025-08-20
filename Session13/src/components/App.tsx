import { Component } from "react";
interface Status {
  theme: boolean;
  language: string;
}
export default class App extends Component<Status> {
  render() {
    let { theme } = this.props;
    let { language } = this.props;
    theme = true;
    language = "english"
    return (
      <div style={{display: "flex", flexDirection: "column"}}>
        <span>
          {language == "vietnamese" ? "Nền" : "Theme"}:{" "}
          {theme == true ? "Sáng" : "Tối"}
        </span>
        <span>
          {language == "vietnamese" ? "Ngôn ngữ" : "Language"}: {language}
        </span>
      </div>
    );
  }
}
