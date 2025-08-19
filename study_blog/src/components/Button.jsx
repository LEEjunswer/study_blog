import {useState} from "react";

const Button = (text,type,emotion)=>{

    const [likeCount, setLikeCount] = useState(0);
    const onChangeClick = (type)=>{
        if(type ==="Like"){
            
            setLikeCount(+1);
            return alert("좋아요");
        }else{
            setLikeCount(-1);
            return alert("싫어요");
        }
    }



    return
        <div className="button_wrapper">
    <button className={`button_${emotion}`} onClick={onChangeClick(type)}>${emotion}</button>
            <span></span>
        </div>
    
}

export  default Button;