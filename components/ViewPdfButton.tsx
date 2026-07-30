'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { getMeAction } from '@/app/actions/auth';
import { Lock, Eye } from 'lucide-react';

export function ViewPdfButton({
  docId,
  fileId,
}: {
  docId: string;
  fileId: string;
}) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMeAction()
      .then((u) => setIsLoggedIn(Boolean(u)))
      .catch(() => setIsLoggedIn(false))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <Button variant="outline" disabled className="flex-1 sm:flex-none rounded-full border-2 border-slate-200 dark:border-slate-700 font-bold">
        Loading…
      </Button>
    );
  }

  if (!isLoggedIn) {
    return (
      <Button
        variant="outline"
        className="flex-1 sm:flex-none rounded-full border-indigo-150/80 !bg-indigo-50/30 !text-indigo-600 hover:!bg-indigo-50/60 hover:!text-indigo-700 dark:border-indigo-900/30 dark:!bg-indigo-950/20 dark:!text-indigo-400 dark:hover:!bg-indigo-900/30 shadow-sm font-bold"
        render={<Link href="/login" />}
      >
        <Lock className="mr-1.5 size-3.5 opacity-80" />
        Sign in to view
      </Button>
    );
  }

  return (
    <Button
      variant="outline"
      className="flex-1 sm:flex-none rounded-full border-2 border-slate-200 dark:border-slate-700 font-bold hover:border-indigo-600 hover:text-indigo-600 dark:hover:border-indigo-400 dark:hover:text-indigo-400 transition-colors"
      render={<Link href={`/view/${docId}?file=${fileId}`} />}
    >
      <Eye className="mr-1.5 size-4" />
      View PDF
    </Button>
  );
}
