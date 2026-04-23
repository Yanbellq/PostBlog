'use client';

import { useEffect } from 'react';

import { Button } from '@/shared/ui';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className={'flex flex-col items-center justify-center min-h-screen space-y-4'}>
      <h2 className={'text-2xl font-bold'}>Ой! Щось пішло не так 😵‍💫</h2>
      <p className={'text-muted-foreground text-center max-w-md'}>
        Сталася помилка при завантаженні даних. Будь ласка, спробуйте ще раз.
      </p>
      <Button onClick={() => reset()}>Спробувати знову</Button>
    </div>
  );
}
