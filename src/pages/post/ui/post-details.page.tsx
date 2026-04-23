'use client';

import { useParams, useRouter } from 'next/navigation';

import { usePostById } from '@/entities/post';
import { Button, Skeleton } from '@/shared/ui';

export function PostDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { data: post, isLoading, isError } = usePostById(params?.id as string);

  if (isLoading) {
    return (
      <main className={'container mx-auto py-16 px-4 max-w-3xl space-y-6'}>
        <Skeleton className={'h-10 w-24 rounded-lg'} />
        <Skeleton className={'h-12 w-3/4 rounded-xl'} />
        <div className={'space-y-3 pt-6'}>
          <Skeleton className={'h-5 w-full rounded-sm'} />
          <Skeleton className={'h-5 w-full rounded-sm'} />
          <Skeleton className={'h-5 w-4/5 rounded-sm'} />
        </div>
      </main>
    );
  }

  if (isError || !post) {
    return (
      <main
        className={
          'container mx-auto py-24 px-4 text-center space-y-6 max-w-lg'
        }
      >
        <span className={'text-6xl'}>😢</span>
        <h1 className={'text-3xl font-bold tracking-tight'}>
          Пост не знайдено
        </h1>
        <p className={'text-muted-foreground leading-relaxed'}>
          Можливо, ви перейшли за неправильним посиланням або пост був
          видалений.
        </p>
        <Button
          variant={'outline'}
          onClick={() => router.push('/')}
        >
          Повернутися на головну
        </Button>
      </main>
    );
  }

  return (
    <main className={'container mx-auto py-12 px-4 md:py-16 max-w-3xl'}>
      <Button
        variant={'ghost'}
        onClick={() => router.back()}
        className={'mb-10 text-muted-foreground hover:text-primary group -ml-2'}
      >
        <span
          className={
            'transition-transform duration-300 group-hover:-translate-x-1 mr-2'
          }
        >
          ←
        </span>
        Назад до списку
      </Button>

      <article className={'space-y-10'}>
        <header className={'space-y-4'}>
          <h1
            className={
              'text-4xl md:text-5xl font-extrabold tracking-tighter leading-tight text-foreground'
            }
          >
            {post.title}
          </h1>
          <div className={'flex items-center gap-3 text-muted-foreground pt-2'}>
            <div
              className={
                'h-10 w-10 rounded-full bg-secondary flex items-center justify-center font-semibold text-sm text-secondary-foreground'
              }
            >
              ID
            </div>
            <div>
              <p className={'font-medium text-foreground text-sm'}>
                Post Author ID: {post.userId}
              </p>
              <p className={'text-xs opacity-80'}>Опубліковано в PostsHub</p>
            </div>
          </div>
        </header>

        <hr className={'border-border/60'} />

        <div
          className={
            'prose prose-neutral max-w-none prose-lg prose-headings:font-bold prose-headings:tracking-tight text-foreground/90 leading-relaxed space-y-6'
          }
        >
          <p
            className={
              'first-letter:text-5xl first-letter:font-bold first-letter:text-primary first-letter:mr-3 first-letter:float-left'
            }
          >
            {post.body}
          </p>
          <p className={'opacity-80 text-base font-light'}>
            {post.body} {post.body} {post.body}
          </p>
        </div>
      </article>
    </main>
  );
}
