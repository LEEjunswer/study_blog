import './App.css';
import {Route, Routes} from "react-router-dom";
import Home from "./pages/Home";
import CreateBlog from "./pages/CreateBlog";
import Edit from "./pages/Edit";
import SearchBlogList from './pages/SearchBlogList';
function App() {
  return (
  <>
  <Routes>
    <Route path="/" element={<Home />}/>
    <Route path={"/create"} element={<CreateBlog />}/>
    <Route path={"/edit/:id"} element={<Edit />}/>
  <Route path={"/search"} element={<SearchBlogList />}/>
  </Routes>
  </>
  );
}

export default App;
