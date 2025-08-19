package com.blogserver.service;

import com.blogserver.entity.Blog;
import com.blogserver.repository.BlogRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@Slf4j
@RequiredArgsConstructor
public class BlogService {

    private final BlogRepository blogRepository;

    public int insertBoard (Blog blog){

        return blogRepository.insertBlog(blog);
    }
    public List<Blog> selectBlogList(Blog blog){
        return blogRepository.selectBlogList(blog);
    }
    public int updateBlog(Blog blog){
        return blogRepository.updateBlog(blog);
    }
    public Blog getBlogDetail(Long blogNo){
        return  blogRepository.getBlogDetail(blogNo);
    }
    public int deleteBlog(Blog blog){
        return blogRepository.deleteBlog(blog);
    }
}
