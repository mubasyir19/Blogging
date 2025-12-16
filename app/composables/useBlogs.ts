interface CommentBlog {
  id: string;
  user: string;
  text: string;
  likes: number;
}

interface Blog {
  id: string;
  title: string;
  author: string;
  publishedAt: string;
  content: string;
  meta: {
    views: number;
    likes: number;
    tags: string[];
    comments: CommentBlog[];
  };
  thumbnail: string;
}

export const useBlogs = () => {
  const config = useRuntimeConfig();

  const getBlogs = () => useFetch<Blog[]>(`${config.public.apiURL}/api/blogs`);

  const getBlogById = (id: string | number) => useFetch<Blog>(`${config.public.apiURL}/api/blogs/${id}`);

  const createBlog = (payload: any) =>
    $fetch(`${config.public.apiURL}/api/blogs`, {
      method: 'POST',
      body: payload,
    });

  const updateBlog = (id: string | number, payload: any) =>
    $fetch(`${config.public.apiURL}/api/blogs/${id}`, {
      method: 'PUT',
      body: payload,
    });

  const deleteBlog = (id: string | number) =>
    $fetch(`${config.public.apiURL}/api/blogs/${id}`, {
      method: 'DELETE',
    });

  return {
    getBlogs,
    getBlogById,
    createBlog,
    updateBlog,
    deleteBlog,
  };
};
