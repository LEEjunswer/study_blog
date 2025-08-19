package com.blogserver.repository;

import com.blogserver.entity.Blog;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface BlogRepository {

    int insertBlog(Blog blog);
    List<Blog> selectBlogList(Blog blog);
    Blog getBlogDetail(Long blogNo);
    int updateBlog(Blog blog);
    int deleteBlog(Blog blog);
}
