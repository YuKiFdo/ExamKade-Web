'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { adminApi, DownloadItem } from '@/lib/admin-api';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Pagination } from '@/components/Pagination';
import { cn } from '@/lib/utils';

export default function AdminDownloadsPage() {
  const router = useRouter();
  const [logs, setLogs] = useState<DownloadItem[]>([]);
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [total, setTotal] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    setLoading(true);
    adminApi
      .downloads(page, 20)
      .then((data) => {
        setLogs(data.downloads || []);
        setTotal(data.total || 0);
        setTotalPages(data.totalPages || 1);
        setLoading(false);
      })
      .catch(() => router.push('/admin/login'));
  }, [router, page]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Download Log</h1>
          <p className="mt-1 text-sm text-muted-foreground">Track all document downloads and user activity</p>
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b bg-muted/50">
                <tr>
                  <th className="px-4 py-3 font-medium text-muted-foreground">When</th>
                  <th className="px-4 py-3 font-medium text-muted-foreground">User</th>
                  <th className="px-4 py-3 font-medium text-muted-foreground">App</th>
                  <th className="px-4 py-3 font-medium text-muted-foreground">Document</th>
                  <th className="px-4 py-3 font-medium text-muted-foreground">File</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-muted-foreground">
                      Loading download logs...
                    </td>
                  </tr>
                ) : logs.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-muted-foreground">
                      No downloads yet.
                    </td>
                  </tr>
                ) : (
                  logs.map((log) => {
                    const appName = log.user?.app?.name || log.user?.appCode || 'Exam Kade';
                    const isExamKade = appName.toLowerCase().includes('exam');

                    return (
                      <tr key={log.id} className="border-b transition-colors hover:bg-muted/30">
                        <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">
                          {new Date(log.createdAt).toLocaleString()}
                        </td>
                        <td className="px-4 py-3 font-mono">
                          +{log.user?.mobile}
                          {log.user?.operator ? (
                            <span className="ml-1.5 text-xs text-muted-foreground">({log.user.operator})</span>
                          ) : null}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={cn(
                              'inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium border',
                              isExamKade
                                ? 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/50 dark:text-indigo-300 dark:border-indigo-800'
                                : 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800',
                            )}
                          >
                            {appName}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-medium">{log.document?.title}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline">{log.documentFile?.medium}</Badge>
                            <span className="text-muted-foreground">{log.documentFile?.fileName}</span>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          <Pagination
            page={page}
            totalPages={totalPages}
            total={total}
            limit={20}
            onPageChange={setPage}
          />
        </CardContent>
      </Card>
    </div>
  );
}
