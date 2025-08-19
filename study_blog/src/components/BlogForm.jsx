import {useEffect, useState} from 'react';
import { useNavigate } from "react-router-dom";
import './BlogForm.css';
import MoveButton from './MoveButton';
import blogApi from '../apis/blog/index';
const BlogForm = ({initData}) => {
    const [isEdit, setIsEdit] = useState(false);
    const [input, setInput] = useState({
        blogNo: "",
        writer: "",
        title: "",
        content: "",
        createTime: "",
        likeCount: 0,
        dislikeCount: 0,
    });

    useEffect(() => {
        if (initData) {
            setInput(prev => ({ ...prev, ...initData }));
            setIsEdit(true);
        }
    }, [initData]);
    const [saving, setSaving] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setInput((prev) => ({
            ...prev,
            [name]: value,
        }));
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log('submitter:', e.nativeEvent?.submitter);
        if (saving) return;
        try {
            setSaving(true);
            if (!isEdit  ) {
                await blogApi.insertBlog({
                    writer: input.writer,
                    title: input.title,
                    content: input.content,
                });
                navigate("/", { replace: true });
            } else {
                const res = await blogApi.updateBlog({
                    blogNo: input.blogNo,
                    writer: input.writer,
                    title: input.title,
                    content: input.content,
                });
                if (res.status === 200) {
                    let confirm= window.confirm("수정이 성공적으로 완료되었습니다. 메인으로 가시겠습니까?");
                    if(confirm){
                        navigate(`/`, { replace: true });
                    }
                    navigate(`/edit/${input.blogNo}`, { replace: true });
                } else {
                    alert("수정 실패. 코드: " + res.status);
                }
            }
        } catch (err) {
            console.error(err);
            alert(isEdit ? "수정에 실패했습니다." : "작성에 실패했습니다.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <form className="BlogForm" onSubmit={handleSubmit}>
            <section className="writer_section">
                <h2>작성자 :</h2>
                <input
                    name="writer"
                    value={input.writer}
                    onChange={handleChange}
                    placeholder="작성자를 입력해주세요"
                    required
                />
                <MoveButton type="button"  value={input.blogNo} method={isEdit ? "delete":"none"} text={"삭제하기"} />
            </section>

            <section className="title_section">
                <h2>제목 :</h2>
                <input
                    name="title"
                    value={input.title}
                    onChange={handleChange}
                    placeholder="제목을 입력해주세요"
                    required
                />
            </section>

            <section className="content_section">
                <h3>내용</h3>
                <textarea
                    name="content"
                    value={input.content}
                    onChange={handleChange}
                    placeholder="내용을 입력해주세요"
                    required
                />
            </section>

            <section className="button_section">
                <MoveButton method={isEdit ? "edit": "created"} type="submit" text={isEdit ? "수정 완료" : "작성 완료"} disabled={saving} />
                <MoveButton type="button" method="cancel" text={isEdit ? "수정 취소" : "작성 취소"} onClick={() => navigate(-1)} />
            </section>
        </form>
    );
};

export default BlogForm;