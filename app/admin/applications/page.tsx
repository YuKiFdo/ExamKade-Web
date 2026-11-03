'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { adminApi, Application } from '@/lib/admin-api';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import {
  Layers,
  Plus,
  Edit2,
  Trash2,
  Key,
  Smartphone,
  Shield,
  Eye,
  EyeOff,
  X,
  Radio,
  Check,
} from 'lucide-react';

interface FormData {
  id?: string;
  name: string;
  code: string;
  dialogAppId: string;
  dialogPassword: string;
  dialogAppHash: string;
  mobitelAppId: string;
  mobitelPassword: string;
  mobitelAppHash: string;
}

const initialForm: FormData = {
  name: '',
  code: '',
  dialogAppId: '',
  dialogPassword: '',
  dialogAppHash: 'abcdefgh',
  mobitelAppId: '',
  mobitelPassword: '',
  mobitelAppHash: 'abcdefgh',
};

export default function AdminApplicationsPage() {
  const router = useRouter();
  const [apps, setApps] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<FormData>(initialForm);
  const [saving, setSaving] = useState(false);
  const [showPasswords, setShowPasswords] = useState<Record<string, boolean>>({});

  const loadApps = () => {
    setLoading(true);
    adminApi
      .applications()
      .then((data) => {
        setApps(data);
        setLoading(false);
      })
      .catch(() => router.push('/admin/login'));
  };

  useEffect(() => {
    loadApps();
  }, [router]);

  const openCreateModal = () => {
    setEditingId(null);
    setFormData(initialForm);
    setModalOpen(true);
  };

  const openEditModal = (app: Application) => {
    setEditingId(app.id);
    setFormData({
      id: app.id,
      name: app.name,
      code: app.code,
      dialogAppId: app.dialogAppId || '',
      dialogPassword: app.dialogPassword || '',
      dialogAppHash: app.dialogAppHash || 'abcdefgh',
      mobitelAppId: app.mobitelAppId || '',
      mobitelPassword: app.mobitelPassword || '',
      mobitelAppHash: app.mobitelAppHash || 'abcdefgh',
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.code.trim()) {
      toast.error('Application Name and Code are required.');
      return;
    }

    setSaving(true);
    try {
      if (editingId) {
        await adminApi.updateApplication(editingId, {
          name: formData.name.trim(),
          code: formData.code.trim(),
          dialogAppId: formData.dialogAppId.trim() || undefined,
          dialogPassword: formData.dialogPassword.trim() || undefined,
          dialogAppHash: formData.dialogAppHash.trim() || 'abcdefgh',
          mobitelAppId: formData.mobitelAppId.trim() || undefined,
          mobitelPassword: formData.mobitelPassword.trim() || undefined,
          mobitelAppHash: formData.mobitelAppHash.trim() || 'abcdefgh',
        });
        toast.success(`Application "${formData.name}" updated successfully!`);
      } else {
        await adminApi.createApplication({
          name: formData.name.trim(),
          code: formData.code.trim(),
          dialogAppId: formData.dialogAppId.trim() || undefined,
          dialogPassword: formData.dialogPassword.trim() || undefined,
          dialogAppHash: formData.dialogAppHash.trim() || 'abcdefgh',
          mobitelAppId: formData.mobitelAppId.trim() || undefined,
          mobitelPassword: formData.mobitelPassword.trim() || undefined,
          mobitelAppHash: formData.mobitelAppHash.trim() || 'abcdefgh',
        });
        toast.success(`Application "${formData.name}" created successfully!`);
      }
      setModalOpen(false);
      loadApps();
    } catch (err: any) {
      toast.error(err.message || 'Failed to save application');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (app: Application) => {
    if (app._count?.users && app._count.users > 0) {
      toast.error(`Cannot delete "${app.name}". There are ${app._count.users} users registered under this application.`);
      return;
    }

    if (!confirm(`Are you sure you want to delete application "${app.name}" (${app.code})?`)) {
      return;
    }

    try {
      await adminApi.deleteApplication(app.id);
      toast.success(`Application "${app.name}" deleted.`);
      loadApps();
    } catch (err: any) {
      toast.error(err.message || 'Failed to delete application');
    }
  };

  const togglePasswordVisibility = (key: string) => {
    setShowPasswords((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Applications</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Configure multi-app credentials for Ideamart (Dialog) and mSpace (Mobitel)
          </p>
        </div>
        <Button onClick={openCreateModal} className="flex items-center gap-2">
          <Plus className="size-4" />
          <span>New Application</span>
        </Button>
      </div>

      {/* Info Banner */}
      <div className="rounded-xl border border-indigo-100 bg-indigo-50/60 p-4 text-sm text-indigo-900 dark:border-indigo-900/50 dark:bg-indigo-950/20 dark:text-indigo-200">
        <div className="flex items-start gap-3">
          <Radio className="mt-0.5 size-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
          <div className="space-y-1">
            <p className="font-semibold">Multi-App Telecom Routing</p>
            <p className="text-xs text-indigo-700/80 dark:text-indigo-300/80">
              This backend powers multiple client apps (e.g. <strong>examKade</strong> and <strong>pastpaperspoddo</strong>).
              When users register from an app, pass the app code (e.g. <code>app: &quot;pastpaperspoddo&quot;</code>) so
              the backend routes OTP &amp; subscription requests through the corresponding carrier credentials.
            </p>
          </div>
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b bg-muted/50">
                <tr>
                  <th className="px-4 py-3 font-medium text-muted-foreground">Application</th>
                  <th className="px-4 py-3 font-medium text-muted-foreground">App Code</th>
                  <th className="px-4 py-3 font-medium text-muted-foreground">Ideamart (Dialog)</th>
                  <th className="px-4 py-3 font-medium text-muted-foreground">mSpace (Mobitel)</th>
                  <th className="px-4 py-3 font-medium text-muted-foreground">Users</th>
                  <th className="px-4 py-3 font-medium text-muted-foreground">Created</th>
                  <th className="px-4 py-3 font-medium text-muted-foreground text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-muted-foreground">
                      Loading applications...
                    </td>
                  </tr>
                ) : apps.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-muted-foreground">
                      No applications configured yet. Click &quot;New Application&quot; to add one.
                    </td>
                  </tr>
                ) : (
                  apps.map((app) => (
                    <tr key={app.id} className="border-b transition-colors hover:bg-muted/30">
                      <td className="px-4 py-3 font-medium">
                        <div className="flex items-center gap-2">
                          <Layers className="size-4 text-indigo-500" />
                          <span>{app.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 font-mono text-xs">
                        <Badge variant="outline">{app.code}</Badge>
                      </td>
                      <td className="px-4 py-3 text-xs">
                        {app.dialogAppId ? (
                          <div className="space-y-0.5">
                            <span className="font-mono text-foreground">{app.dialogAppId}</span>
                            <span className="block text-[11px] text-muted-foreground">
                              {app.dialogPassword ? '••••••••' : 'No password'}
                            </span>
                          </div>
                        ) : (
                          <span className="text-muted-foreground italic">Uses .env fallback</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-xs">
                        {app.mobitelAppId ? (
                          <div className="space-y-0.5">
                            <span className="font-mono text-foreground">{app.mobitelAppId}</span>
                            <span className="block text-[11px] text-muted-foreground">
                              {app.mobitelPassword ? '••••••••' : 'No password'}
                            </span>
                          </div>
                        ) : (
                          <span className="text-muted-foreground italic">Uses .env fallback</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant="secondary" className="font-mono">
                          {app._count?.users ?? 0}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-xs text-muted-foreground">
                        {new Date(app.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openEditModal(app)}
                            className="h-8 px-2 text-muted-foreground hover:text-foreground"
                          >
                            <Edit2 className="size-3.5" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDelete(app)}
                            className="h-8 px-2 text-destructive hover:bg-destructive/10"
                          >
                            <Trash2 className="size-3.5" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Modal Dialog */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="absolute right-4 top-4 rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <X className="size-5" />
            </button>

            <div className="mb-6">
              <h2 className="text-xl font-bold">
                {editingId ? 'Edit Application' : 'Create New Application'}
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Set application identifiers and carrier credentials for Ideamart and mSpace.
              </p>
            </div>

            <form onSubmit={handleSave} className="space-y-6">
              {/* Basic Details */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Application Name *
                  </label>
                  <Input
                    required
                    placeholder="e.g. Past Papers Poddo"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                  <p className="text-[11px] text-muted-foreground">Human-readable label for admin dashboard</p>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Application Code (Slug) *
                  </label>
                  <Input
                    required
                    placeholder="e.g. pastpaperspoddo"
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  />
                  <p className="text-[11px] text-muted-foreground">Identifier sent by clients (e.g. pastpaperspoddo)</p>
                </div>
              </div>

              {/* Dialog / Ideamart Credentials */}
              <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800 space-y-4">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5 dark:border-slate-800">
                  <Smartphone className="size-4 text-red-500" />
                  <span className="font-semibold text-sm">Dialog (Ideamart) Credentials</span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-muted-foreground">Dialog Application ID</label>
                    <Input
                      placeholder="e.g. APP_001234"
                      value={formData.dialogAppId}
                      onChange={(e) => setFormData({ ...formData, dialogAppId: e.target.value })}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-muted-foreground">Dialog Password</label>
                    <div className="relative">
                      <Input
                        type={showPasswords.dialog ? 'text' : 'password'}
                        placeholder="••••••••••••"
                        value={formData.dialogPassword}
                        onChange={(e) => setFormData({ ...formData, dialogPassword: e.target.value })}
                        className="pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => togglePasswordVisibility('dialog')}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showPasswords.dialog ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">Dialog Application Hash</label>
                  <Input
                    placeholder="abcdefgh"
                    value={formData.dialogAppHash}
                    onChange={(e) => setFormData({ ...formData, dialogAppHash: e.target.value })}
                  />
                </div>
              </div>

              {/* Mobitel / mSpace Credentials */}
              <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800 space-y-4">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5 dark:border-slate-800">
                  <Smartphone className="size-4 text-blue-500" />
                  <span className="font-semibold text-sm">Mobitel (mSpace) Credentials</span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-muted-foreground">Mobitel Application ID</label>
                    <Input
                      placeholder="e.g. APP_005678"
                      value={formData.mobitelAppId}
                      onChange={(e) => setFormData({ ...formData, mobitelAppId: e.target.value })}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-muted-foreground">Mobitel Password</label>
                    <div className="relative">
                      <Input
                        type={showPasswords.mobitel ? 'text' : 'password'}
                        placeholder="••••••••••••"
                        value={formData.mobitelPassword}
                        onChange={(e) => setFormData({ ...formData, mobitelPassword: e.target.value })}
                        className="pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => togglePasswordVisibility('mobitel')}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showPasswords.mobitel ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground">Mobitel Application Hash</label>
                  <Input
                    placeholder="abcdefgh"
                    value={formData.mobitelAppHash}
                    onChange={(e) => setFormData({ ...formData, mobitelAppHash: e.target.value })}
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setModalOpen(false)}
                  disabled={saving}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={saving}>
                  {saving ? 'Saving...' : editingId ? 'Update Application' : 'Create Application'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

