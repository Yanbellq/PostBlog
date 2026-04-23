import { api } from '@/shared/api';

import { IPost } from '@/entities/post';

export const postService = {
  async getPosts(): Promise<IPost[]> {
    const { data } = await api.get<IPost[]>('/posts');
    return data;
  },
  async getPostById(id: string): Promise<IPost> {
    const { data } = await api.get<IPost>(`/posts/${id}`);
    return data;
  },
};
