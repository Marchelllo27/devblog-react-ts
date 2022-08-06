import mainApi from "./mainApi";
import { IBlog } from "../../types/blog";

const authApiEndpoints = mainApi.injectEndpoints({
  endpoints: builder => ({
    fetchAllBlogs: builder.query<IBlog[], void>({
      query: () => ({ url: "/blogs" }),
      providesTags: [{ type: "Blog", id: "LIST" }],
    }),
    addBlog: builder.mutation<IBlog, IBlog>({
      query: blog => ({ url: "/blogs/create", method: "POST", body: blog }),
      invalidatesTags: [{ type: "Blog", id: "LIST" }],
    }),
    updateBlog: builder.mutation<IBlog, IBlog>({
      query: blog => ({ url: `/blogs/update/${blog._id}`, method: "PUT", body: blog }),
      invalidatesTags: [{ type: "Blog", id: "LIST" }],
    }),
    deleteBlog: builder.mutation<IBlog, IBlog>({
      query: id => ({ url: `/blogs/delete/${id}`, method: "DELETE" }),
      invalidatesTags: [{ type: "Blog", id: "LIST" }],
    }),
  }),
});

export const { useFetchAllBlogsQuery, useAddBlogMutation, useUpdateBlogMutation } = authApiEndpoints;
