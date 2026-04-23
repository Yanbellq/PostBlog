import { useQuery } from '@tanstack/react-query';

import { postService } from './post.service';

export const postKeys = {
  all: ['posts'] as const,
  details: (id: string) => [...postKeys.all, id] as const,
};

export const usePosts = () =>
  useQuery({
    queryKey: postKeys.all,
    queryFn: postService.getPosts,
    staleTime: 5 * 60 * 1000,
  });

export const usePostById = (id: string) =>
  useQuery({
    queryKey: postKeys.details(id),
    queryFn: () => postService.getPostById(id),
    enabled: !!id,
  });
