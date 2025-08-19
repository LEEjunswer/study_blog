package com.blogserver.controller;

import com.blogserver.entity.Blog;
import com.blogserver.service.BlogService;
import lombok.RequiredArgsConstructor;
import org.apache.ibatis.jdbc.Null;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/blog/")
@RequiredArgsConstructor
public class BlogController {

    private final BlogService blogService;

    @PostMapping("insertBlog")
    public ResponseEntity<?> insertBlog(@RequestBody  Blog blog){
        System.out.println("진입확인 ");
        System.out.println("blog = " + blog);
        int check = blogService.insertBoard(blog);
        if(check > 0) {
            return ResponseEntity.ok().body("게시글 생성 성공");
        }
        return  ResponseEntity.status(HttpStatus.BAD_REQUEST).body("게시글 생성 실패");
    }


    @GetMapping("/getBlogList")
    public ResponseEntity<?> selectBlogList(@RequestParam(defaultValue = "0") int offset,@RequestParam(defaultValue = "20") int limit){

        Blog blog = new Blog();
        blog.setLimit(limit);
        blog.setOffset(offset);
        System.out.println("진입확인");
        List<Blog> list =blogService.selectBlogList(blog);
        System.out.println("list.size() = " + list.size());
        System.out.println(list.toString());
        return ResponseEntity.ok(list);
    }
    @PostMapping("/updateBlog")
    public ResponseEntity<?> updateBlog(@RequestBody Blog blog){
        System.out.println("진입확인");
        int check =blogService.updateBlog(blog);
        if(check > 0){
            return ResponseEntity.ok().body("성공적으로 수정 완료");
        }
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("업데이트 실패");
    }
    @GetMapping("/getBlogDetail")
    public ResponseEntity<?> getBlogDetail(@RequestParam String blogNo){
       Long changeLongNo = Long.valueOf(blogNo);
        System.out.println("겟 블로그 디테일 확인");
        Blog blog = blogService.getBlogDetail(changeLongNo);
        if(blog != null){
            return ResponseEntity.ok().body(blog);
        }
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("해당 데이터 존재x");
    }

    @GetMapping("/searchGetBlogList")
    public ResponseEntity<?> searchGetBlogList(@RequestParam(defaultValue = "0") int offset, @RequestParam(defaultValue = "20") int limit,
                                               @RequestParam(defaultValue = "")String title,@RequestParam(defaultValue = "")String content,@RequestParam(defaultValue = "")String writer){

        System.out.println(" title = " +title  + "content = "+content +"writer = " +writer ) ;
        Blog blog = new Blog();
        blog.setLimit(limit);
        blog.setOffset(offset);
        blog.setTitle(title);
        blog.setContent(content);
        blog.setWriter(writer);
        System.out.println("blog ==== "+blog);
        List<Blog> list =blogService.selectBlogList(blog);
        System.out.println("list.size() = " + list.size());
        return ResponseEntity.ok(list);
    }

    @PostMapping("/deleteBlog")
    public ResponseEntity<?> deleteBlog(@RequestBody Blog blog){
        System.out.println("삭제 진입");
        int check = blogService.deleteBlog(blog);
        if(check > 0){
            System.out.println(blog.getBlogNo() +" 삭제 성공" );
            return  ResponseEntity.ok().body("삭제 성공");
        }
        System.out.println(blog.getBlogNo() +" 삭제 실패" );
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("삭제 실패");
    }
}
