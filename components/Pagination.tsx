'use client';

import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PaginationProps {
  page: number;
  totalPages: number;
  total?: number;
  limit?: number;
  onPageChange: (newPage: number) => void;
  className?: string;
}

export function Pagination({
  page,
  totalPages,
  total,
  limit = 20,
  onPageChange,
  className,
}: PaginationProps) {
  if (totalPages <= 1 && (!total || total <= limit)) {
    if (total !== undefined && total > 0) {
      return (
        <div className={cn('flex items-center justify-between text-xs text-muted-foreground px-2 py-3', className)}>
          <span>Showing {total} {total === 1 ? 'entry' : 'entries'}</span>
        </div>
      );
    }
    return null;
  }

  const startEntry = total ? Math.min(total, Math.max(1, (page - 1) * limit + 1)) : Math.max(1, (page - 1) * limit + 1);
  const endEntry = total ? Math.min(total, page * limit) : page * limit;

  // Build page numbers with ellipsis
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (page > 3) pages.push('...');
      const start = Math.max(2, page - 1);
      const end = Math.min(totalPages - 1, page + 1);
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
      if (page < totalPages - 2) pages.push('...');
      pages.push(totalPages);
    }
    return pages;
  };

  return (
    <div className={cn('flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-3 border-t border-border text-xs text-muted-foreground', className)}>
      <div>
        {total !== undefined ? (
          <span>
            Showing <strong className="font-semibold text-foreground">{startEntry}</strong> to{' '}
            <strong className="font-semibold text-foreground">{endEntry}</strong> of{' '}
            <strong className="font-semibold text-foreground">{total}</strong> entries
          </span>
        ) : (
          <span>Page {page} of {totalPages}</span>
        )}
      </div>

      <div className="flex items-center gap-1.5">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          className="h-8 gap-1 px-2.5"
        >
          <ChevronLeft className="size-3.5" />
          <span>Previous</span>
        </Button>

        <div className="flex items-center gap-1">
          {getPageNumbers().map((p, idx) => {
            if (p === '...') {
              return (
                <span key={`dots-${idx}`} className="px-1.5 py-1 text-muted-foreground">
                  ...
                </span>
              );
            }
            const isCurrent = p === page;
            return (
              <Button
                key={`page-${p}`}
                variant={isCurrent ? 'default' : 'outline'}
                size="sm"
                onClick={() => onPageChange(p as number)}
                className="h-8 w-8 p-0"
              >
                {p}
              </Button>
            );
          })}
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          className="h-8 gap-1 px-2.5"
        >
          <span>Next</span>
          <ChevronRight className="size-3.5" />
        </Button>
      </div>
    </div>
  );
}

