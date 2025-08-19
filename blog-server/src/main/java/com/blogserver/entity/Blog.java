package com.blogserver.entity;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.NonNull;
import lombok.Setter;
import lombok.ToString;

@Getter
@Setter
@ToString
public class Blog {

    //블로그 번호
    private Long blogNo;
    /*블로그 작성자*/
    @NotNull(message = "작성자는 널이 들어올 수 없습니다")
    private String writer;
    /*블로그 제목*/
    @NotNull(message = "블로그 제목은 널이 들어올 수 없습니다")
    private String title;
    /*게시글 내용*/
    @NotNull(message = "블로그 내용은 널이 들어올 수 없습니다")
    private String content;

    /*블로그 작성 날자*/
    private String createTime;
    /*블로그 삭제 일자*/
    private String deleteTime;
    /*게시글 삭제 유무 디폴트 N*/
    private boolean deleteFlag;
    /*좋아요 수*/
    private int likeCount;
    /*싫어요 수*/
    private int dislikeCount;


    private int limit;
    private int offset;
    private String order;
}
