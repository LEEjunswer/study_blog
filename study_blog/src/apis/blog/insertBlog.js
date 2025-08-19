import apiClient from '../../utils/axios';

const insertBlog = (data) => apiClient.post('/blog/insertBlog', data);

export default insertBlog;