import './BlogList.css';
import blogApi from '../apis/blog/index';
import { useEffect, useState } from "react";
import {useNavigate} from "react-router-dom";
const BlogList = ({initData}) => {
    const [list, setList] = useState([]);
    const nav = useNavigate();

    useEffect(() => {
        if(initData){
            console.log("진입");
            console.log("initData" , initData);
            setList(initData);
            return;
        }
        (async () => {
            try {

                let res = await blogApi.getBlogList({ offset: 0, limit: 20 });
                console.log("resCheck", res);
                console.log("list 데이터 확인:", res.data);
                setList(res.data);
            } catch (e) {
                console.error(e);
            }
        })();
    }, [initData]);
    const formatterInserttime =(insertTime)=>{
        console.log('insertTime =',insertTime)
        let newStr = insertTime.substring(0, insertTime.indexOf("."));
            return newStr;
    };

    const onClickLikeCount = async (blogNo) => {
        console.log("증가");
        let data = {
            'blogNo': blogNo,
            'likeCount': 1
    };
        try {
            let res = await blogApi.updateBlog(data);
            if(res.status === 200){
                alert("정상적으로 좋아요 눌렀습니다");
                setList(prev => prev.map(item =>
                        item.blogNo === blogNo
                            ? { ...item, likeCount: (item.likeCount ?? 0) + 1 }
                            : item
                    ));
                return;
            }
            alert("서버에러");
        } catch (e) {
            console.log('원인', e);
        }
    };

    const onClickDislikeCount = async (blogNo) => {
        console.log("감소");
        let data = {
            'blogNo': blogNo,
            'dislikeCount': -1
        };
        try {
            let res = await blogApi.updateBlog(data);
            if(res.status === 200){
                alert("정상적으로 싫어요 눌렀습니다");
                setList(prev => prev.map(item =>
                    item.blogNo === blogNo
                        ? { ...item, dislikeCount: (item.dislikeCount ?? 0) - 1 }
                        : item
                ));
                return;
            }
            alert("서버에러");
        } catch (e) {
            console.log('원인', e);
        }
    };
    const onClickEdit= (blogNo)=>{
        nav(`/edit/${blogNo}`);
    }

    return (
        <div className="BlogList">
            {list.map(b => (
                <div key={b.blogNo} className="list-wrapper">
                    <section className="section_header">
                    <h3>제목 : {b.title} </h3> <h4><button onClick={()=>onClickEdit(b.blogNo)} className="edit_button">✏️ 수정하기</button> 작성일 : {formatterInserttime(b.createTime)}</h4>
                    </section>
                    <section className="content_section">
                        <h4>{b.content}</h4>
                    </section>
                    <section className="like_section">
                        <span onClick={() => onClickLikeCount(b.blogNo)}  className="like">❤️ {b.likeCount}</span><span onClick={()=>{onClickDislikeCount(b.blogNo)}}  className="dislike">👎 {b.dislikeCount}</span>
                    </section>
                </div>
            ))}
        </div>
    );
};
export default BlogList;