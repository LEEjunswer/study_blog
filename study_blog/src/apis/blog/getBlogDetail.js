import apiClient from '../../utils/axios';

const getBlogDetail = ( params) => {
    return apiClient.get('/blog/getBlogDetail', { params });
};
export default getBlogDetail;