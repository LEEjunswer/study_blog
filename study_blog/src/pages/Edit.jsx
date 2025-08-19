import {useParams} from "react-router-dom";
import {useState,useEffect} from 'react';
import blogApi from '../apis/blog/index';
import Header from "../layouts/Header";
import BlogForm from "../components/BlogForm";
const Edit = ()=>{
    const { id } = useParams();
    const [blog, setBlog] = useState(null);
    useEffect(() => {
        if (!id) return;
        (async () => {
            try {
                const res = await blogApi.getBlogDetail({ blogNo: String(id) });
                if (res.status === 200) {
                    console.log(res.data);
                    setBlog(res.data);
                } else {
                    console.log("서버오류 상태", res.status);
                }
            } catch (e) {
                console.error(e);
            }
        })();
    }, [id]);
    return <div className="Edit">
        <Header />
        <BlogForm initData={blog}  />
    </div>
}

export default Edit;