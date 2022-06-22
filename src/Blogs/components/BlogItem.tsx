import React from "react";
import { Box } from "@mui/system";
import { Typography, Paper } from "@mui/material";
import { Link } from "react-router-dom";

import { BlogType } from "../page/Blogs";
import classes from "./BlogItem.module.css";

interface Props {
  content: BlogType;
}

const BlogItem: React.FC<Props> = props => {
  const { title, imageUrl, excerpt, date, slug } = props.content;

  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <Link to={`/blogs/${slug}`}>
      <Paper className={classes.card}>
        <Box className={classes.imageBox}>
          <img src={imageUrl} alt={title} />
        </Box>
        <Box className={classes.text}>
          <Typography variant="h6" component="h2">
            {title}
          </Typography>
          <time>{formattedDate}</time>
          <Typography variant="body2" component="p">
            {excerpt}
          </Typography>
        </Box>
      </Paper>
    </Link>
  );
};

export default BlogItem;
