import { PostList } from '@/widgets/post-list';

export const HomePage = () => {
  return (
    <main className={'container mx-auto py-12 px-4 md:py-16'}>
      <div className={'max-w-2xl mx-auto mb-12 text-center space-y-2'}>
        <h1 className={'text-4xl md:text-5xl font-extrabold tracking-tighter text-foreground'}>
          Останні публікації
        </h1>
        <p className={'text-xl text-muted-foreground font-light leading-normal'}>
          Дізнавайтеся нове та надихайтеся історіями від нашої спільноти.
        </p>
      </div>
      <PostList />
    </main>
  );
};
