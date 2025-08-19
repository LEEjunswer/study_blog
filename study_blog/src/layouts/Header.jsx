import './Header.css';
import { useState,useEffect } from 'react';
import MoveButton from '../components/MoveButton';
import blogApi from '../apis/blog/index';
import { useNavigate } from "react-router-dom";
const Header = ({query , type})=>{
    const [input,setInput] = useState();
    const [typeSelect,setTypeSelect] =useState("writer");
    const nav = useNavigate();
    const handleChange = (e) => {
        setInput(e.target.value);
    };
    useEffect(() => {
        if(type) {
            setInput(query);
            setTypeSelect(type);
        }
        }, []);

    useEffect(() => {
        console.log("체인지");
    }, [typeSelect]);
    const onClickSearch = async ()=>{
        console.log("inpu === ",input.length);
      if(input.trim().length < 2){
            alert("검색어는 2글자 이상 입력해야합니다.");
            return;
        }else{
          try{
             let data = {};
             console.log("typeSelect === =",typeSelect );
            if(typeSelect ==="title"){
                data={'title':input};
            }else if(typeSelect ==="content"){
                data={'content':input};
            }else if(typeSelect ==="writer"){
                data={'writer':input};
            }else{
                alert("잘못된 접근입니다");
                return;
            }
            let res =await blogApi.searchGetBlogList(data);
            if(res.status === 200){
                if(typeSelect ==="title") {
                    nav(`/search?title=${data.title}`);
                    return;
                }else if(typeSelect ==="content"){
                    nav(`/search?content=${data.content}`);
                    return;
                }else{
                    nav(`/search?writer=${data.writer}`);
                    return;
                }
            }
          }catch (e){
              console.log("에러원인 = ",e);
          }
      }
    }
    const onClickHome = ()=>{
        nav('/');
    }

    return <div className="Header">
        <div className="black-nav">
            <div onClick={onClickHome} >Study_Blog</div>
        </div>
        <div className="query_area">
            <div className="search_from">
                <select value={typeSelect} onChange={(e) => setTypeSelect(e.target.value)} className="search_option">
                    <option value="writer" selected>작성자</option>
                    <option value="title">제목</option>
                    <option value="content">내용</option>
                </select>
                <input
                type="text"
                placeholder="검색어를 입력하세요"
                value={input}
                onChange={handleChange}
            />
            <button onClick={onClickSearch} className="search_button">검색</button>
            </div>
        </div>
        <div className="header_button">
            <MoveButton method="create" type={"create"} text={"생성"}  />
        </div>
    </div>

};

export default Header;