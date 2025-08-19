import apiClient from '../../utils/axios';

const getBlogList = (data) => {
    return apiClient.get('/blog/getBlogList')};

export default getBlogList;