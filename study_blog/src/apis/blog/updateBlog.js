import apiClient from '../../utils/axios';

const updateBlog = (data) => apiClient.post('/blog/updateBlog', data);

export default updateBlog;