'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { adminApi, AdminUser, Application } from '@/lib/admin-api';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Pagination } from '@/components/Pagination';
import { cn } from '@/lib/utils';
import { Smartphone, Globe, Layers } from 'lucide-react';

export default function AdminUsersPage() {
  const router = useRouter();
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [sourceFilter, setSourceFilter] = useState<string>('ALL');
  const [selectedApp, setSelectedApp] = useState<string>('ALL');
  const [loading, setLoading] = useState<boolean>(true);
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [total, setTotal] = useState<number>(0);

  useEffect(() => {
    adminApi
      .applications()
      .then(setApplications)
      .catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    adminApi
      .users({ page, limit: 20, source: sourceFilter, app: selectedApp })
      .then((data) => {
        setUsers(data.users || []);
        setTotal(data.total || 0);
        setTotalPages(data.totalPages || 1);
        setLoading(false);
      })
      .catch(() => router.push('/admin/login'));
  }, [router, sourceFilter, selectedApp, page]);

  const handleAppChange = (appCode: string) => {
    setSelectedApp(appCode);
    setPage(1);
  };

  const handleSourceChange = (val: string | null) => {
    setSourceFilter(val || 'ALL');
    setPage(1);
  };

  const getAppName = (u: AdminUser) => {
    if (u.app?.name) return u.app.name;
    const found = applications.find((a) => a.code.toLowerCase() === (u.appCode || '').toLowerCase());
    if (found) return found.name;
    return u.appCode || 'Exam Kade';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Users</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage platform users and view registrations across connected applications
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={sourceFilter} onValueChange={handleSourceChange}>
            <SelectTrigger className="w-[170px]">
              <SelectValue placeholder="Filter by source" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All Sources</SelectItem>
              <SelectItem value="WEB">Web</SelectItem>
              <SelectItem value="MOBILE">Mobile</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* App Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-border pb-3">
        <button
          type="button"
          onClick={() => handleAppChange('ALL')}
          className={cn(
            'flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all',
            selectedApp === 'ALL'
              ? 'bg-primary text-primary-foreground shadow-sm'
              : 'text-muted-foreground hover:bg-muted hover:text-foreground',
          )}
        >
          <Layers className="size-4" />
          <span>All Apps</span>
          <span
            className={cn(
              'rounded-full px-2 py-0.5 text-xs font-mono',
              selectedApp === 'ALL'
                ? 'bg-primary-foreground/20 text-primary-foreground'
                : 'bg-muted text-muted-foreground',
            )}
          >
            {selectedApp === 'ALL' ? total : users.length}
          </span>
        </button>

        {applications.map((app) => {
          const isActive = selectedApp.toLowerCase() === app.code.toLowerCase();
          return (
            <button
              key={app.id}
              type="button"
              onClick={() => handleAppChange(app.code)}
              className={cn(
                'flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all',
                isActive
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground',
              )}
            >
              <span>{app.name}</span>
              {app._count?.users !== undefined && (
                <span
                  className={cn(
                    'rounded-full px-2 py-0.5 text-xs font-mono',
                    isActive
                      ? 'bg-primary-foreground/20 text-primary-foreground'
                      : 'bg-muted text-muted-foreground',
                  )}
                >
                  {app._count.users}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b bg-muted/50">
                <tr>
                  <th className="px-4 py-3 font-medium text-muted-foreground">Mobile</th>
                  <th className="px-4 py-3 font-medium text-muted-foreground">Application</th>
                  <th className="px-4 py-3 font-medium text-muted-foreground">Operator</th>
                  <th className="px-4 py-3 font-medium text-muted-foreground">Source</th>
                  <th className="px-4 py-3 font-medium text-muted-foreground">Subscription</th>
                  <th className="px-4 py-3 font-medium text-muted-foreground">Downloads</th>
                  <th className="px-4 py-3 font-medium text-muted-foreground">Joined</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-muted-foreground">
                      Loading users...
                    </td>
                  </tr>
                ) : users.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-muted-foreground">
                      No users found for this filter.
                    </td>
                  </tr>
                ) : (
                  users.map((u) => {
                    const appName = getAppName(u);
                    const isExamKade = appName.toLowerCase().includes('exam');

                    return (
                      <tr key={u.id} className="border-b transition-colors hover:bg-muted/30">
                        <td className="px-4 py-3 font-mono">
                          +{u.mobile}
                          {u.name ? <span className="ml-2 text-xs text-muted-foreground">({u.name})</span> : null}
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
                        <td className="px-4 py-3">{u.operator}</td>
                        <td className="px-4 py-3">
                          <Badge variant="outline" className="flex w-fit items-center gap-1 text-xs">
                            {u.registrationSource === 'MOBILE' ? (
                              <Smartphone className="size-3" />
                            ) : (
                              <Globe className="size-3" />
                            )}
                            {u.registrationSource}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <Badge variant={u.subscriptionStatus === 'ACTIVE' ? 'default' : 'secondary'}>
                            {u.subscriptionStatus}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">{u._count?.downloadLogs ?? 0}</td>
                        <td className="px-4 py-3 text-muted-foreground">
                          {u.subscribedAt ? new Date(u.subscribedAt).toLocaleDateString() : '—'}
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
