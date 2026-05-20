'use client';

import { useRouter } from 'next/navigation';

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-8 px-4">
      <div className="text-center">
        <div className="text-9xl font-bold opacity-20 select-none">404</div>
        <h1 className="text-3xl font-bold mt-4">Page Not Found</h1>
        <p className="text-muted-foreground mt-2">
          The page you're looking for doesn't exist.
        </p>
      </div>

      <div className="flex gap-4">
        <button
          onClick={() => window.history.back()}
          className="px-6 py-2 rounded-lg border border-border hover:bg-muted transition-colors"
        >
          Go Back
        </button>
        <button
          onClick={() => router.push('/')}
          className="px-6 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}
