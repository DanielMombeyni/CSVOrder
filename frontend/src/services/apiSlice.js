import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const getApiBaseUrl = () => {
  const baseUrl = import.meta.env.VITE_API_URL || "http://localhost:8000";
  console.log("API Base URL:", `${baseUrl}/api`);
  return `${baseUrl}/api`;
};

const baseQuery = fetchBaseQuery({
  baseUrl: getApiBaseUrl(),
  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth.token;
    if (token) {
      headers.set("authorization", `Bearer ${token}`);
    }
    headers.set("Content-Type", "application/json");
    headers.set("Accept", "application/json");
    return headers;
  },
});

const baseQueryWithInterceptor = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);

  if (result.error) {
    console.error("API Error:", result.error);

    if (result.error.status === 401) {
      api.dispatch({ type: "auth/logout" });
    }

    if (result.error.status === 404) {
      console.error("Endpoint not found:", args.url);
    }
  }

  return result;
};

const baseQueryWithFileUpload = async (args, api, extraOptions) => {
  if (args.method === "POST" && args.body instanceof FormData) {
    const headers = new Headers();
    const token = api.getState().auth.token;
    if (token) {
      headers.set("authorization", `Bearer ${token}`);
    }

    return baseQueryWithInterceptor(
      {
        ...args,
        headers,
      },
      api,
      extraOptions
    );
  }

  return baseQueryWithInterceptor(args, api, extraOptions);
};

export const apiSlice = createApi({
  baseQuery: baseQueryWithFileUpload,
  tagTypes: ["Order"],
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (credentials) => ({
        url: "/auth/login/",
        method: "POST",
        body: credentials,
      }),
    }),
    register: builder.mutation({
      query: (userData) => ({
        url: "/auth/register/",
        method: "POST",
        body: userData,
      }),
    }),
    getOrders: builder.query({
      query: () => "/orders/",
      providesTags: ["Order"],
    }),
    getOrder: builder.query({
      query: (id) => `/orders/${id}/`,
      providesTags: (result, error, id) => [{ type: "Order", id }],
    }),
    createOrder: builder.mutation({
      query: (formData) => ({
        url: "/orders/",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Order"],
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useGetOrdersQuery,
  useGetOrderQuery,
  useCreateOrderMutation,
} = apiSlice;
