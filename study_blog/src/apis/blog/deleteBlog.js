import apiClient from '../../utils/axios';

const deleteBlog = (data) => apiClient.post('/blog/deleteBlog', data);

export default deleteBlog;