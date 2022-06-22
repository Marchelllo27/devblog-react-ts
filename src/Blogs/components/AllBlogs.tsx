import React from "react";
import Grid from "@mui/material/Grid";
import BlogItem from "./BlogItem";
import { BlogType } from "../page/Blogs";
import classes from "./AllBlogs.module.css";

interface Props {
  blogs: BlogType[];
}

const AllBlogs: React.FC<Props> = props => {
  return (
    <Grid
      container
      spacing={4}
      justifyContent="center"
      className={classes.gridContainer}
      component="ul"
    >
      {props.blogs.map(blog => (
        <Grid item xs={12} sm={6} md={4} lg={3} component="li">
          <BlogItem content={blog} />
        </Grid>
      ))}
    </Grid>
  );
};

export default AllBlogs;
