import mainApi from "./mainApi";

const authApiEndpoints = mainApi.injectEndpoints({
  endpoints: builder => ({
    loginUser: builder.mutation({
      query: body => ({ url: "/users/login", method: "POST", body }),
    }),
  }),
});

export const { useLoginUserMutation } = authApiEndpoints;
