import { useCallback, useEffect, useRef, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import {
  ExternalLink,
  FileText,
  Folder,
  RefreshCw,
  Search,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  driveApi,
  WorkspaceAuthError,
  type DriveFile,
} from '../../lib/workspaceApi';
import { useWorkspaceAuth } from '../../context/WorkspaceAuthContext';
import { ConfirmActionModal } from '../ConfirmActionModal';

export function DrivePanel() {
  const { token, invalidateToken } = useWorkspaceAuth();
  const [files, setFiles] = useState<DriveFile[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pendingDelete, setPendingDelete] = useState<DriveFile | null>(null);
  const [pendingUpload, setPendingUpload] = useState<File | null>(null);
  const [isMutating, setIsMutating] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadFiles = useCallback(
    async (query = '') => {
      if (!token) return;
      setLoading(true);
      setError(null);
      try {
        const result = await driveApi.listFiles(token, query);
        setFiles(result);
      } catch (err) {
        if (err instanceof WorkspaceAuthError) {
          invalidateToken(err.message);
          return;
        }
        setError(
          err instanceof Error ? err.message : 'Unable to load Google Drive files.'
        );
      } finally {
        setLoading(false);
      }
    },
    [token, invalidateToken]
  );

  useEffect(() => {
    loadFiles('');
  }, [loadFiles]);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    loadFiles(searchQuery);
  };

  const handleFileChosen = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPendingUpload(file);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const confirmUpload = async () => {
    if (!token || !pendingUpload) return;
    setIsMutating(true);
    setError(null);
    setStatusMessage(null);
    try {
      const uploaded = await driveApi.uploadFile(token, pendingUpload);
      setStatusMessage(`Uploaded "${uploaded.name}" to Google Drive.`);
      setPendingUpload(null);
      await loadFiles(searchQuery);
    } catch (err) {
      if (err instanceof WorkspaceAuthError) {
        invalidateToken(err.message);
        return;
      }
      setError(
        err instanceof Error ? err.message : 'Failed to upload file to Drive.'
      );
      setPendingUpload(null);
    } finally {
      setIsMutating(false);
    }
  };

  const confirmDelete = async () => {
    if (!token || !pendingDelete) return;
    setIsMutating(true);
    setError(null);
    setStatusMessage(null);
    try {
      await driveApi.deleteFile(token, pendingDelete.id);
      setStatusMessage(`Deleted "${pendingDelete.name}" from Google Drive.`);
      setPendingDelete(null);
      await loadFiles(searchQuery);
    } catch (err) {
      if (err instanceof WorkspaceAuthError) {
        invalidateToken(err.message);
        return;
      }
      setError(
        err instanceof Error ? err.message : 'Failed to delete file from Drive.'
      );
      setPendingDelete(null);
    } finally {
      setIsMutating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <form onSubmit={handleSearch} className="flex w-full max-w-md gap-2">
          <div className="relative flex-1">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Drive files by name..."
              aria-label="Search Google Drive files"
              className="h-10 w-full rounded-sm border border-slate-300 bg-white pl-9 pr-3 text-sm text-[#0B1930] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="h-10 rounded-sm border border-slate-300 bg-white px-4 text-xs font-semibold text-[#0B1930] transition-colors hover:bg-[#F1F5F9]"
          >
            Search
          </button>
        </form>

        <div className="flex items-center gap-2.5">
          <input
            ref={fileInputRef}
            type="file"
            onChange={handleFileChosen}
            className="sr-only"
            id="drive-upload-input"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex h-10 items-center gap-2 rounded-sm bg-[#2563EB] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
          >
            <Upload className="h-4 w-4" />
            <span>Upload File</span>
          </button>

          <button
            type="button"
            onClick={() => loadFiles(searchQuery)}
            disabled={loading}
            aria-label="Refresh Drive files"
            className="inline-flex h-10 items-center gap-1.5 rounded-sm border border-slate-300 bg-white px-3 text-xs font-semibold text-[#0B1930] transition-colors hover:bg-[#F1F5F9] disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {statusMessage && (
        <div className="border border-slate-200 bg-[#F1F5F9] px-4 py-3 text-xs font-medium text-[#0B1930]">
          {statusMessage}
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800"
        >
          <span>{error}</span>
          <button
            type="button"
            onClick={() => loadFiles(searchQuery)}
            className="font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <div className="space-y-2 border border-slate-200 bg-white p-6">
          {[1, 2, 3, 4].map((row) => (
            <div
              key={row}
              className="h-10 animate-pulse bg-[#F1F5F9]"
            />
          ))}
        </div>
      ) : files.length === 0 ? (
        <div className="border border-slate-200 bg-[#F1F5F9] p-10 text-center">
          <p className="font-display text-base font-bold text-[#0B1930]">
            No Google Drive files found
          </p>
          <p className="mt-1.5 text-xs text-[#334155]">
            {searchQuery
              ? 'No files matched your search query.'
              : 'Your Drive currently has no matching files.'}
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto border border-slate-200 bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-[#F1F5F9] text-xs font-semibold text-[#0B1930]">
                <th className="px-4 py-3">File Name</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Modified</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {files.map((file) => {
                const isFolder =
                  file.mimeType === 'application/vnd.google-apps.folder';
                return (
                  <tr key={file.id} className="hover:bg-[#F8FAFC]">
                    <td className="px-4 py-3 font-medium text-[#0B1930]">
                      <div className="flex items-center gap-2.5">
                        {isFolder ? (
                          <Folder className="h-4 w-4 shrink-0 text-[#2563EB]" />
                        ) : (
                          <FileText className="h-4 w-4 shrink-0 text-slate-400" />
                        )}
                        <span className="truncate max-w-xs sm:max-w-md">
                          {file.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500">
                      {file.mimeType.replace('application/vnd.google-apps.', 'Google ')}
                    </td>
                    <td className="px-4 py-3 text-xs tabular-nums text-slate-500">
                      {file.modifiedTime
                        ? new Date(file.modifiedTime).toLocaleDateString()
                        : '—'}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-2">
                        {file.webViewLink && (
                          <a
                            href={file.webViewLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${file.name} in Google Drive`}
                            className="inline-flex h-8 items-center gap-1 rounded-sm border border-slate-200 px-2.5 text-xs font-medium text-[#0B1930] hover:border-[#2563EB] hover:text-[#2563EB]"
                          >
                            <span>Open</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => setPendingDelete(file)}
                          aria-label={`Delete ${file.name}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-slate-200 text-slate-500 transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmActionModal
        open={Boolean(pendingUpload)}
        title="Upload File to Google Drive?"
        description="Confirm uploading the selected file to your connected Google Drive account."
        details={
          pendingUpload
            ? [
                `File: ${pendingUpload.name}`,
                `Size: ${(pendingUpload.size / 1024).toFixed(1)} KB`,
              ]
            : []
        }
        confirmLabel="Upload File"
        isBusy={isMutating}
        onConfirm={confirmUpload}
        onCancel={() => setPendingUpload(null)}
      />

      <ConfirmActionModal
        open={Boolean(pendingDelete)}
        title="Delete File from Google Drive?"
        description="This action permanently deletes the file from your Google Drive and cannot be undone."
        details={pendingDelete ? [`File Name: ${pendingDelete.name}`] : []}
        confirmLabel="Delete File"
        destructive
        isBusy={isMutating}
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}
