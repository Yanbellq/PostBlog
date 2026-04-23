import Link from 'next/link';

import {
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/shared/ui';

import { IPost } from '@/entities/post';

interface PostCardProps {
  post: IPost;
}

export const PostCard = ({ post }: PostCardProps) => {
  return (
    <Card className={'flex flex-col h-full group transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border border-border/50 bg-card'}>
      <CardHeader className={'grow-0 pb-3'}>
        <CardTitle className={'line-clamp-2 text-xl font-semibold leading-tight tracking-tight group-hover:text-primary transition-colors'}>
          {post.title}
        </CardTitle>
      </CardHeader>
      <CardContent className={'grow pt-0 pb-4'}>
        <p className={'text-muted-foreground leading-relaxed text-sm opacity-90'}>
          {post.body.substring(0, 100)}...{' '}
        </p>
      </CardContent>
      <CardFooter className={'pt-0 pb-5'}>
        <Button
          asChild
          variant={'ghost'}
          className={'w-full text-primary hover:bg-primary/5 font-medium text-sm group/btn'}
        >
          <Link
            href={`/posts/${post.id}`}
            className={'flex items-center justify-center gap-1.5'}
          >
            Читати далі
            <span className={'transition-transform duration-300 group-hover/btn:translate-x-1'}>
              →
            </span>
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
};
