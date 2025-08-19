import { useNavigate } from 'react-router-dom';
import './MoveButton.css';
import blogApi from '../apis/blog/index';
import {useEffect} from 'react';
const MoveButton = ({value,method,text,type})=>{
    const nav = useNavigate();
    let blogNo = value;

    useEffect(() => {
        console.log('blogNo =',blogNo);
    }, [blogNo]);
    const moveButton = async ()=>{
        if(method ==="create"){
            nav('/create', { state: { initData: null } });
        }else if(method==="created"){
            nav('/',{replace:true});
        } else if(method==="cancel"){
            nav('/',{replace:true});
        }else if(method==="delete"){
            console.log("delete");
            try{

           let  res = await blogApi.deleteBlog({"blogNo" : blogNo, 'deleteFlag': true});
           if(res.status === 200){
               alert("정상적으로 블로그 글이 삭제 되었습니다");
               nav('/',{replace:true});
           }else{
               alert("삭제 실패 원인 코드",res.status);
           }
            }catch (e){
                console.log('에러 원인 =',e);
            }
        }
    };

    return <button value={blogNo} type={type} onClick={moveButton} className={`move_button button_${method}`} >{text}</button>;
}

export default MoveButton;