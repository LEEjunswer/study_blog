import Header from '../layouts/Header';
import BlogList from '../components/BlogList';
import { useSearchParams } from "react-router-dom";
import {useEffect,useState} from "react";
import blogApi from '../apis/blog/index';
const SearchBlogList = ()=>{
    const [searchParams] = useSearchParams();
    const [list, setList] = useState([]);
    const title = searchParams.get('title');
    const content = searchParams.get('content');
    const writer = searchParams.get('writer');
    let field = "";
    let keyword = "";
    if(title){
       field ="title";
       keyword=title;
    }else if(content){
        field ="content";
        keyword=content;
    }else{
        field ="writer";
        keyword=writer;
    }

    useEffect(() => {
        if (!keyword) return;
        (async () => {
            try {
                let data = {};
                if(field ==="title") {
                    data = {"title": keyword};
                }else if(field ==="content"){
                    data = {"content": keyword};
                }else{
                    data = {"writer": keyword};
                }
                console.log("data === ",data);
                const res = await blogApi.searchGetBlogList(data);
                setList(res.data);
                console.log("검색 결과:", res.data);
            } catch (e) {
                console.error(e);
            }
        })();
    }, [field, keyword]);
    return<div className="SearchBlogList">
        <Header query={keyword} type={field}/>
        <BlogList initData={list}/>
    </div>
}

export default SearchBlogList;