import AllBlogs from "../components/AllBlogs";

import dummyBlogItems from "../../utils/dumy-blogs";


export interface BlogType {
  title: string;
  imageUrl: string;
  excerpt: string;
  date: string;
  slug: string;
}

const Blogs = () => {
  return <AllBlogs blogs={dummyBlogItems} />;
};

export default Blogs;
