import { useCallback, useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { ExternalLink, FileSpreadsheet, Plus, RefreshCw } from 'lucide-react';
import {
  sheetsApi,
  WorkspaceAuthError,
  type SheetTabInfo,
  type SpreadsheetSummary,
} from '../../lib/workspaceApi';
import { useWorkspaceAuth } from '../../context/WorkspaceAuthContext';
import { ConfirmActionModal } from '../ConfirmActionModal';

export function SheetsPanel() {
  const { token, invalidateToken } = useWorkspaceAuth();
  const [spreadsheets, setSpreadsheets] = useState<SpreadsheetSummary[]>([]);
  const [selectedSheetId, setSelectedSheetId] = useState<string | null>(null);
  const [sheetTitle, setSheetTitle] = useState('');
  const [tabs, setTabs] = useState<SheetTabInfo[]>([]);
  const [activeTab, setActiveTab] = useState<string>('');
  const [rows, setRows] = useState<string[][]>([]);

  const [loadingList, setLoadingList] = useState(true);
  const [loadingData, setLoadingData] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const [newSheetName, setNewSheetName] = useState(
    'QS Minds — Client & Inquiry Tracker'
  );
  const [rowInput, setRowInput] = useState('');

  const [pendingCreate, setPendingCreate] = useState<string | null>(null);
  const [pendingAppendRow, setPendingAppendRow] = useState<string[] | null>(null);
  const [isMutating, setIsMutating] = useState(false);

  const loadSpreadsheets = useCallback(async () => {
    if (!token) return;
    setLoadingList(true);
    setError(null);
    try {
      const list = await sheetsApi.listSpreadsheets(token);
      setSpreadsheets(list);
      if (list.length > 0 && !selectedSheetId) {
        setSelectedSheetId(list[0].id);
      }
    } catch (err) {
      if (err instanceof WorkspaceAuthError) {
        invalidateToken(err.message);
        return;
      }
      setError(
        err instanceof Error ? err.message : 'Unable to load Google Sheets.'
      );
    } finally {
      setLoadingList(false);
    }
  }, [token, selectedSheetId, invalidateToken]);

  useEffect(() => {
    loadSpreadsheets();
  }, [loadSpreadsheets]);

  const loadSpreadsheetContents = useCallback(
    async (spreadsheetId: string, preferredTab?: string) => {
      if (!token) return;
      setLoadingData(true);
      setError(null);
      try {
        const meta = await sheetsApi.getMetadata(token, spreadsheetId);
        setSheetTitle(meta.title);
        setTabs(meta.sheets);
        const tabToRead =
          preferredTab && meta.sheets.some((t) => t.title === preferredTab)
            ? preferredTab
            : meta.sheets[0]?.title || '';
        setActiveTab(tabToRead);

        if (tabToRead) {
          const values = await sheetsApi.getSheetValues(
            token,
            spreadsheetId,
            tabToRead
          );
          setRows(values);
        } else {
          setRows([]);
        }
      } catch (err) {
        if (err instanceof WorkspaceAuthError) {
          invalidateToken(err.message);
          return;
        }
        setError(
          err instanceof Error
            ? err.message
            : 'Unable to read spreadsheet data.'
        );
      } finally {
        setLoadingData(false);
      }
    },
    [token, invalidateToken]
  );

  useEffect(() => {
    if (selectedSheetId) {
      loadSpreadsheetContents(selectedSheetId);
    }
  }, [selectedSheetId, loadSpreadsheetContents]);

  const handleRequestCreate = (e: FormEvent) => {
    e.preventDefault();
    if (!newSheetName.trim()) return;
    setPendingCreate(newSheetName.trim());
  };

  const confirmCreateSpreadsheet = async () => {
    if (!token || !pendingCreate) return;
    setIsMutating(true);
    setError(null);
    setStatusMessage(null);
    try {
      const created = await sheetsApi.createSpreadsheet(token, pendingCreate, [
        'Date',
        'Company / Client',
        'Contact Email',
        'Service Scope',
        'Status',
      ]);
      setStatusMessage(`Created spreadsheet "${created.title}".`);
      setPendingCreate(null);
      await loadSpreadsheets();
      setSelectedSheetId(created.spreadsheetId);
    } catch (err) {
      if (err instanceof WorkspaceAuthError) {
        invalidateToken(err.message);
        return;
      }
      setError(
        err instanceof Error ? err.message : 'Failed to create spreadsheet.'
      );
      setPendingCreate(null);
    } finally {
      setIsMutating(false);
    }
  };

  const handleRequestAppend = (e: FormEvent) => {
    e.preventDefault();
    if (!rowInput.trim()) return;
    const cells = rowInput.split(',').map((cell) => cell.trim());
    setPendingAppendRow(cells);
  };

  const confirmAppendRow = async () => {
    if (!token || !selectedSheetId || !activeTab || !pendingAppendRow) return;
    setIsMutating(true);
    setError(null);
    setStatusMessage(null);
    try {
      await sheetsApi.appendRow(
        token,
        selectedSheetId,
        activeTab,
        pendingAppendRow
      );
      setStatusMessage(`Appended row to "${activeTab}".`);
      setRowInput('');
      setPendingAppendRow(null);
      await loadSpreadsheetContents(selectedSheetId, activeTab);
    } catch (err) {
      if (err instanceof WorkspaceAuthError) {
        invalidateToken(err.message);
        return;
      }
      setError(err instanceof Error ? err.message : 'Failed to append row.');
      setPendingAppendRow(null);
    } finally {
      setIsMutating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Sidebar: Spreadsheet List & Create */}
        <div className="space-y-4 lg:col-span-4">
          <div className="border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-bold text-[#0B1930]">
                Your Spreadsheets
              </h3>
              <button
                type="button"
                onClick={loadSpreadsheets}
                disabled={loadingList}
                aria-label="Refresh spreadsheets list"
                className="text-slate-500 hover:text-[#0B1930]"
              >
                <RefreshCw
                  className={`h-4 w-4 ${loadingList ? 'animate-spin' : ''}`}
                />
              </button>
            </div>

            {loadingList ? (
              <div className="mt-4 space-y-2">
                {[1, 2, 3].map((n) => (
                  <div key={n} className="h-9 animate-pulse bg-[#F1F5F9]" />
                ))}
              </div>
            ) : spreadsheets.length === 0 ? (
              <p className="mt-4 text-xs text-slate-500">
                No spreadsheets found in Google Drive. Create one below.
              </p>
            ) : (
              <ul className="mt-4 max-h-72 space-y-1.5 overflow-y-auto">
                {spreadsheets.map((sheet) => {
                  const isSelected = sheet.id === selectedSheetId;
                  return (
                    <li key={sheet.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedSheetId(sheet.id)}
                        className={`flex w-full items-center gap-2.5 rounded-sm px-3 py-2 text-left text-xs font-medium transition-colors ${
                          isSelected
                            ? 'bg-[#0B1930] text-white'
                            : 'bg-[#F1F5F9] text-[#334155] hover:bg-slate-200'
                        }`}
                      >
                        <FileSpreadsheet className="h-4 w-4 shrink-0" />
                        <span className="truncate">{sheet.name}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <form
            onSubmit={handleRequestCreate}
            className="border border-slate-200 bg-[#F1F5F9] p-5"
          >
            <h3 className="font-display text-sm font-bold text-[#0B1930]">
              Create Tracker Sheet
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Creates a new Google Sheet with standard client inquiry columns.
            </p>
            <input
              type="text"
              value={newSheetName}
              onChange={(e) => setNewSheetName(e.target.value)}
              aria-label="New spreadsheet title"
              className="mt-3 h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-xs text-[#0B1930] focus:border-[#2563EB] focus:outline-none"
            />
            <button
              type="submit"
              className="mt-3 inline-flex h-10 w-full items-center justify-center gap-2 rounded-sm bg-[#2563EB] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
            >
              <Plus className="h-4 w-4" />
              <span>Create Google Sheet</span>
            </button>
          </form>
        </div>

        {/* Right Main Area: Tabs, Grid, Append Row */}
        <div className="space-y-4 lg:col-span-8">
          {statusMessage && (
            <div className="border border-slate-200 bg-[#F1F5F9] px-4 py-3 text-xs font-medium text-[#0B1930]">
              {statusMessage}
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800"
            >
              {error}
            </div>
          )}

          {!selectedSheetId ? (
            <div className="border border-slate-200 bg-[#F1F5F9] p-12 text-center">
              <p className="font-display text-base font-bold text-[#0B1930]">
                Select or Create a Spreadsheet
              </p>
              <p className="mt-1.5 text-xs text-[#334155]">
                Choose a Google Sheet from the list or create a new tracker sheet.
              </p>
            </div>
          ) : (
            <div className="border border-slate-200 bg-white">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
                <div>
                  <h3 className="font-display text-base font-bold text-[#0B1930]">
                    {sheetTitle || 'Loading spreadsheet...'}
                  </h3>
                  {tabs.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {tabs.map((tab) => (
                        <button
                          key={tab.sheetId}
                          type="button"
                          onClick={() =>
                            loadSpreadsheetContents(selectedSheetId, tab.title)
                          }
                          className={`rounded-sm px-2.5 py-1 text-xs font-medium transition-colors ${
                            activeTab === tab.title
                              ? 'bg-[#2563EB] text-white'
                              : 'bg-[#F1F5F9] text-[#334155] hover:bg-slate-200'
                          }`}
                        >
                          {tab.title}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <a
                  href={`https://docs.google.com/spreadsheets/d/${selectedSheetId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-slate-300 px-3 text-xs font-semibold text-[#0B1930] hover:border-[#2563EB]"
                >
                  <span>Open in Sheets</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              {loadingData ? (
                <div className="space-y-2 p-6">
                  {[1, 2, 3].map((n) => (
                    <div key={n} className="h-8 animate-pulse bg-[#F1F5F9]" />
                  ))}
                </div>
              ) : rows.length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-500">
                  This sheet tab has no rows yet. Add a row below.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 bg-[#F1F5F9] font-semibold text-[#0B1930]">
                        {rows[0].map((cell, idx) => (
                          <th key={idx} className="whitespace-nowrap px-4 py-2.5">
                            {cell || `Column ${idx + 1}`}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {rows.slice(1).map((row, rowIndex) => (
                        <tr key={rowIndex} className="hover:bg-[#F8FAFC]">
                          {rows[0].map((_, colIndex) => (
                            <td
                              key={colIndex}
                              className="whitespace-nowrap px-4 py-2.5 tabular-nums text-[#334155]"
                            >
                              {row[colIndex] || ''}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <form
                onSubmit={handleRequestAppend}
                className="border-t border-slate-200 bg-[#F1F5F9] p-4"
              >
                <label
                  htmlFor="append-row-input"
                  className="block text-xs font-semibold text-[#0B1930]"
                >
                  Append Row to &ldquo;{activeTab || 'Sheet'}&rdquo; (comma-separated values)
                </label>
                <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                  <input
                    id="append-row-input"
                    type="text"
                    value={rowInput}
                    onChange={(e) => setRowInput(e.target.value)}
                    placeholder="2026-12-15, Acme Packaging, buyer@acme.com, Machinery Marketing, Active"
                    className="h-10 flex-1 rounded-sm border border-slate-300 bg-white px-3 text-xs text-[#0B1930] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={!activeTab || !rowInput.trim()}
                    className="h-10 rounded-sm bg-[#0B1930] px-4 text-xs font-semibold text-white transition-colors hover:bg-slate-800 disabled:opacity-50"
                  >
                    Append Row
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>

      <ConfirmActionModal
        open={Boolean(pendingCreate)}
        title="Create New Google Spreadsheet?"
        description="This will create a new spreadsheet in your Google Drive with header columns."
        details={pendingCreate ? [`Spreadsheet Title: ${pendingCreate}`] : []}
        confirmLabel="Create Spreadsheet"
        isBusy={isMutating}
        onConfirm={confirmCreateSpreadsheet}
        onCancel={() => setPendingCreate(null)}
      />

      <ConfirmActionModal
        open={Boolean(pendingAppendRow)}
        title="Append Row to Google Sheet?"
        description={`Confirm adding a new row to "${activeTab}" inside "${sheetTitle}".`}
        details={
          pendingAppendRow
            ? [`Row Values: ${pendingAppendRow.join(' | ')}`]
            : []
        }
        confirmLabel="Append Row"
        isBusy={isMutating}
        onConfirm={confirmAppendRow}
        onCancel={() => setPendingAppendRow(null)}
      />
    </div>
  );
}
