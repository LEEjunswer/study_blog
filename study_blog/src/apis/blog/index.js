import insertBlog from './insertBlog';
import getBlogList from './getBlogList';
import updateBlog from './updateBlog';
import deleteBlog from './deleteBlog';
import getBlogDetail from './getBlogDetail';
import searchGetBlogList from './searchGetBlogList';
const blogApi = {
    insertBlog,
    getBlogList,
    updateBlog,
    getBlogDetail,
    searchGetBlogList,
    deleteBlog
};

export default blogApi;