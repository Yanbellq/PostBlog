'use client';

import { PostCard, usePosts } from '@/entities/post';
import { Card, CardContent, CardHeader, Skeleton } from '@/shared/ui';

const PostCardSkeleton = () => (
  <Card className={'flex flex-col h-full border border-border/50'}>
    <CardHeader className={'pb-3'}>
      <Skeleton className={'h-6 w-3/4 rounded-md'} />
      <Skeleton className={'h-6 w-1/2 rounded-md mt-1'} />
    </CardHeader>
    <CardContent className={'grow space-y-2 pt-0'}>
      <Skeleton className={'h-4 w-full rounded-sm'} />
      <Skeleton className={'h-4 w-5/6 rounded-sm'} />
      <Skeleton className={'h-4 w-4/5 rounded-sm'} />
    </CardContent>
    <div className={'p-5 pt-0'}>
      <Skeleton className={'h-10 w-full rounded-lg'} />
    </div>
  </Card>
);

export const PostList = () => {
  const { data: posts, isLoading, isError } = usePosts();

  if (isLoading) {
    return (
      <div className={'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'}>
        {[...Array(6)].map((_, i) => (
          <PostCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div
        className={
          'text-center py-16 border-2 border-dashed border-destructive/30 rounded-2xl bg-destructive/5'
        }
      >
        <p className={'text-destructive font-semibold text-lg'}>
          Ой! Помилка завантаження постів.
        </p>
        <p className={'text-destructive/80 text-sm mt-1'}>
          Перевірте підключення або спробуйте пізніше.
        </p>
      </div>
    );
  }

  return (
    <div className={'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'}>
      {posts?.map(post => (
        <PostCard
          key={post.id}
          post={post}
        />
      ))}
    </div>
  );
};
