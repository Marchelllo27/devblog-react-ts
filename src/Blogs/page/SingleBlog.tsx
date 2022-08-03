import React from "react";
import { useParams } from "react-router-dom";
import BlogDetail from "../components/BlogDetail";

const dummy_blog_data = {
  id: "b1",
  title: "HTML",
  imageUrl: "https://grafikart.fr/uploads/attachments/2017/508-600a91df43655220452798.jpg",
  excerpt:
    "JavaScript is a scripting language that enables you to create dynamically updating content, control multimedia, animate images, and pretty much everything else.",
  date: "2021-06-10",
  slug: "html-markup-language",
};

const SingleBlog = () => {
  const { id } = useParams();
  // FETCH BLOG FROM DB

  return <BlogDetail blogData={dummy_blog_data} />;
};

export default SingleBlog;
