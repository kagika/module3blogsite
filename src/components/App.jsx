import blogData from "../data/blog";
import Header from "./Header"
import About from "./About"
import logo from "../assets/logo"
import ArticleList from "./ArticleList";


console.log(blogData);

function App() {
  return (
    <div className="App">
      <Header name = {blogData.name} />
      <About image = {logo} about = "About this blog" />
      <ArticleList posts = {blogData.posts} />
    </div>
    
  );
}

export default App;
