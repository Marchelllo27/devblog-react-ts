import React from "react";
import { Paper, Stack, Typography } from "@mui/material";
import { Box } from "@mui/system";
import { BlogType } from "../page/Blogs";

import classes from "./BlogDetail.module.css";

interface Props {
  blogData: BlogType;
}

const BlogDetail: React.FC<Props> = props => {
  const { title, imageUrl, excerpt, date } = props.blogData;

  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <Paper component="article" className={classes.paper}>
      <Stack
        justifyContent="space-around"
        alignItems="center"
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        className={classes.blogHeader}
      >
        <Typography variant="h2" component="h2">
          {title}
        </Typography>
        <img src={imageUrl} alt={title} />
      </Stack>
      <hr />
      <time dateTime={date}>{formattedDate}</time>
      <Box className={classes.blogContent}>
        <Typography variant="h5" component="h3">
          What is {title}?
        </Typography>
        <Typography variant="body1" component="p">
          {excerpt}
        </Typography>
      </Box>
    </Paper>
  );
};

export default BlogDetail;
