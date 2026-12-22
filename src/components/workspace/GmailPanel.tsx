import { useCallback, useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Mail, RefreshCw, Search, Send } from 'lucide-react';
import {
  gmailApi,
  WorkspaceAuthError,
  type GmailMessageSummary,
} from '../../lib/workspaceApi';
import { useWorkspaceAuth } from '../../context/WorkspaceAuthContext';
import { ConfirmActionModal } from '../ConfirmActionModal';

export function GmailPanel() {
  const { token, invalidateToken } = useWorkspaceAuth();
  const [messages, setMessages] = useState<GmailMessageSummary[]>([]);
  const [selectedMessage, setSelectedMessage] =
    useState<GmailMessageSummary | null>(null);
  const [messageBody, setMessageBody] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const [loadingList, setLoadingList] = useState(true);
  const [loadingBody, setLoadingBody] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const [toEmail, setToEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [bodyText, setBodyText] = useState('');
  const [pendingSend, setPendingSend] = useState<{
    to: string;
    subject: string;
    body: string;
  } | null>(null);
  const [isSending, setIsSending] = useState(false);

  const loadMessages = useCallback(
    async (query = '') => {
      if (!token) return;
      setLoadingList(true);
      setError(null);
      try {
        const list = await gmailApi.listMessages(token, query);
        setMessages(list);
      } catch (err) {
        if (err instanceof WorkspaceAuthError) {
          invalidateToken(err.message);
          return;
        }
        setError(
          err instanceof Error ? err.message : 'Unable to load Gmail messages.'
        );
      } finally {
        setLoadingList(false);
      }
    },
    [token, invalidateToken]
  );

  useEffect(() => {
    loadMessages('');
  }, [loadMessages]);

  const handleSelectMessage = async (msg: GmailMessageSummary) => {
    if (!token) return;
    setSelectedMessage(msg);
    setLoadingBody(true);
    try {
      const fullText = await gmailApi.getMessageBody(token, msg.id);
      setMessageBody(fullText);
    } catch (err) {
      if (err instanceof WorkspaceAuthError) {
        invalidateToken(err.message);
        return;
      }
      setMessageBody(msg.snippet);
    } finally {
      setLoadingBody(false);
    }
  };

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    loadMessages(searchQuery);
  };

  const handleRequestSend = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!toEmail.trim() || !subject.trim() || !bodyText.trim()) {
      setError('Please provide recipient, subject, and message body.');
      return;
    }
    setPendingSend({
      to: toEmail.trim(),
      subject: subject.trim(),
      body: bodyText.trim(),
    });
  };

  const confirmSendEmail = async () => {
    if (!token || !pendingSend) return;
    setIsSending(true);
    setError(null);
    setStatusMessage(null);
    try {
      await gmailApi.sendEmail(token, pendingSend);
      setStatusMessage(`Email sent to ${pendingSend.to}.`);
      setPendingSend(null);
      setToEmail('');
      setSubject('');
      setBodyText('');
      await loadMessages(searchQuery);
    } catch (err) {
      if (err instanceof WorkspaceAuthError) {
        invalidateToken(err.message);
        return;
      }
      setError(err instanceof Error ? err.message : 'Failed to send email.');
      setPendingSend(null);
    } finally {
      setIsSending(false);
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
              placeholder="Search Gmail (e.g., from:client or inquiry)..."
              aria-label="Search Gmail messages"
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

        <button
          type="button"
          onClick={() => loadMessages(searchQuery)}
          disabled={loadingList}
          className="inline-flex h-10 items-center gap-1.5 rounded-sm border border-slate-300 bg-white px-3 text-xs font-semibold text-[#0B1930] transition-colors hover:bg-[#F1F5F9]"
        >
          <RefreshCw
            className={`h-3.5 w-3.5 ${loadingList ? 'animate-spin' : ''}`}
          />
          <span>Refresh Inbox</span>
        </button>
      </div>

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

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Inbox List */}
        <div className="border border-slate-200 bg-white lg:col-span-5">
          <div className="border-b border-slate-200 bg-[#F1F5F9] px-4 py-3">
            <h3 className="font-display text-xs font-bold text-[#0B1930]">
              Recent Messages
            </h3>
          </div>
          {loadingList ? (
            <div className="space-y-2 p-4">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="h-14 animate-pulse bg-[#F1F5F9]" />
              ))}
            </div>
          ) : messages.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500">
              No Gmail messages matched your query.
            </div>
          ) : (
            <ul className="max-h-[420px] divide-y divide-slate-200 overflow-y-auto">
              {messages.map((msg) => {
                const isSelected = selectedMessage?.id === msg.id;
                return (
                  <li key={msg.id}>
                    <button
                      type="button"
                      onClick={() => handleSelectMessage(msg)}
                      className={`w-full px-4 py-3.5 text-left transition-colors ${
                        isSelected ? 'bg-[#F1F5F9]' : 'hover:bg-[#F8FAFC]'
                      }`}
                    >
                      <p className="truncate text-xs font-semibold text-[#2563EB]">
                        {msg.from}
                      </p>
                      <p className="mt-0.5 truncate font-display text-sm font-bold text-[#0B1930]">
                        {msg.subject}
                      </p>
                      <p className="mt-1 line-clamp-2 text-xs text-slate-500">
                        {msg.snippet}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Message Reader + Compose */}
        <div className="space-y-6 lg:col-span-7">
          {selectedMessage && (
            <div className="border border-slate-200 bg-white p-6">
              <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-bold text-[#0B1930]">
                    {selectedMessage.subject}
                  </h3>
                  <p className="mt-1 truncate text-xs text-slate-500">
                    From: {selectedMessage.from}
                  </p>
                </div>
                <Mail className="h-4 w-4 shrink-0 text-[#2563EB]" />
              </div>
              <div className="mt-4 max-h-60 overflow-y-auto whitespace-pre-wrap text-xs leading-relaxed text-[#334155]">
                {loadingBody ? 'Loading message content...' : messageBody}
              </div>
            </div>
          )}

          <form
            onSubmit={handleRequestSend}
            className="border border-slate-200 bg-[#F1F5F9] p-6"
          >
            <h3 className="font-display text-base font-bold text-[#0B1930]">
              Compose &amp; Send via Gmail
            </h3>
            <div className="mt-4 space-y-3">
              <input
                type="email"
                value={toEmail}
                onChange={(e) => setToEmail(e.target.value)}
                placeholder="Recipient email address"
                aria-label="Recipient email address"
                className="h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-sm text-[#0B1930] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
              />
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Subject"
                aria-label="Email subject"
                className="h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-sm text-[#0B1930] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
              />
              <textarea
                rows={4}
                value={bodyText}
                onChange={(e) => setBodyText(e.target.value)}
                placeholder="Write your corporate email..."
                aria-label="Email body"
                className="w-full rounded-sm border border-slate-300 bg-white p-3 text-sm text-[#0B1930] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex h-10 items-center gap-2 rounded-sm bg-[#2563EB] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Send Email</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      <ConfirmActionModal
        open={Boolean(pendingSend)}
        title="Send Email via Gmail?"
        description="Confirm sending this email from your connected Gmail account."
        details={
          pendingSend
            ? [
                `To: ${pendingSend.to}`,
                `Subject: ${pendingSend.subject}`,
              ]
            : []
        }
        confirmLabel="Send Email"
        isBusy={isSending}
        onConfirm={confirmSendEmail}
        onCancel={() => setPendingSend(null)}
      />
    </div>
  );
}
