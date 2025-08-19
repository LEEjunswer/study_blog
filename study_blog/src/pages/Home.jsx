import Header from "../layouts/Header";
import BlogList from "../components/BlogList";
import { useState } from 'react';
const Home =()=>{
    return(
<div className="Home">
    <Header />
      <BlogList />
</div>
    );
}

export  default Home;