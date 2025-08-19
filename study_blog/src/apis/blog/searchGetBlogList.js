import apiClient from '../../utils/axios';

const searchGetBlogList=(params) =>{
    return apiClient.get('/blog/searchGetBlogList',{params})
};

export default searchGetBlogList;