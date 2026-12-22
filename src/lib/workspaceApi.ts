export class WorkspaceAuthError extends Error {
  constructor(message = 'Your Google Workspace session expired. Please sign in again.') {
    super(message);
    this.name = 'WorkspaceAuthError';
  }
}

async function workspaceFetch<T>(
  url: string,
  token: string,
  init: RequestInit = {}
): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(init.headers || {}),
    },
  });

  if (res.status === 401) {
    throw new WorkspaceAuthError();
  }

  if (res.status === 204) {
    return undefined as T;
  }

  const text = await res.text();
  let data: unknown = {};
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = { message: text };
  }

  if (!res.ok) {
    const errObj = data as { error?: { message?: string }; message?: string };
    const msg =
      errObj?.error?.message ||
      errObj?.message ||
      `Google Workspace request failed (${res.status}).`;
    throw new Error(msg);
  }

  return data as T;
}

// ---------- Google Drive ----------

export interface DriveFile {
  id: string;
  name: string;
  mimeType: string;
  modifiedTime?: string;
  size?: string;
  webViewLink?: string;
}

export const driveApi = {
  async listFiles(token: string, searchQuery = ''): Promise<DriveFile[]> {
    const clauses = ['trashed = false'];
    if (searchQuery.trim()) {
      const escaped = searchQuery.trim().replace(/'/g, "\\'");
      clauses.push(`name contains '${escaped}'`);
    }
    const params = new URLSearchParams({
      q: clauses.join(' and '),
      pageSize: '25',
      orderBy: 'modifiedTime desc',
      fields: 'files(id,name,mimeType,modifiedTime,size,webViewLink)',
    });
    const data = await workspaceFetch<{ files?: DriveFile[] }>(
      `https://www.googleapis.com/drive/v3/files?${params.toString()}`,
      token
    );
    return data.files || [];
  },

  async uploadFile(token: string, file: File): Promise<DriveFile> {
    const metadata = {
      name: file.name,
      mimeType: file.type || 'application/octet-stream',
    };
    const form = new FormData();
    form.append(
      'metadata',
      new Blob([JSON.stringify(metadata)], { type: 'application/json' })
    );
    form.append('file', file);

    return workspaceFetch<DriveFile>(
      'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,mimeType,modifiedTime,size,webViewLink',
      token,
      {
        method: 'POST',
        body: form,
      }
    );
  },

  async deleteFile(token: string, fileId: string): Promise<void> {
    await workspaceFetch<void>(
      `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}`,
      token,
      { method: 'DELETE' }
    );
  },
};

// ---------- Google Sheets ----------

export interface SpreadsheetSummary {
  id: string;
  name: string;
  modifiedTime?: string;
  webViewLink?: string;
}

export interface SheetTabInfo {
  sheetId: number;
  title: string;
}

export interface SpreadsheetMetadata {
  title: string;
  sheets: SheetTabInfo[];
}

export const sheetsApi = {
  async listSpreadsheets(token: string): Promise<SpreadsheetSummary[]> {
    const params = new URLSearchParams({
      q: "mimeType = 'application/vnd.google-apps.spreadsheet' and trashed = false",
      pageSize: '20',
      orderBy: 'modifiedTime desc',
      fields: 'files(id,name,modifiedTime,webViewLink)',
    });
    const data = await workspaceFetch<{ files?: SpreadsheetSummary[] }>(
      `https://www.googleapis.com/drive/v3/files?${params.toString()}`,
      token
    );
    return data.files || [];
  },

  async getMetadata(
    token: string,
    spreadsheetId: string
  ): Promise<SpreadsheetMetadata> {
    const data = await workspaceFetch<{
      properties?: { title?: string };
      sheets?: Array<{ properties?: { sheetId?: number; title?: string } }>;
    }>(
      `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
        spreadsheetId
      )}?fields=properties.title,sheets.properties(sheetId,title)`,
      token
    );

    return {
      title: data.properties?.title || 'Untitled Spreadsheet',
      sheets: (data.sheets || []).map((s, idx) => ({
        sheetId: s.properties?.sheetId ?? idx,
        title: s.properties?.title || `Sheet${idx + 1}`,
      })),
    };
  },

  async getSheetValues(
    token: string,
    spreadsheetId: string,
    sheetTitle: string
  ): Promise<string[][]> {
    const safeTitle = `'${sheetTitle.replace(/'/g, "''")}'!A1:Z50`;
    const data = await workspaceFetch<{ values?: string[][] }>(
      `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
        spreadsheetId
      )}/values/${encodeURIComponent(safeTitle)}`,
      token
    );
    return data.values || [];
  },

  async createSpreadsheet(
    token: string,
    title: string,
    initialHeaders: string[]
  ): Promise<{ spreadsheetId: string; title: string; firstSheetTitle: string }> {
    const created = await workspaceFetch<{
      spreadsheetId: string;
      properties?: { title?: string };
      sheets?: Array<{ properties?: { title?: string } }>;
    }>('https://sheets.googleapis.com/v4/spreadsheets', token, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        properties: { title },
      }),
    });

    const firstSheetTitle =
      created.sheets?.[0]?.properties?.title || 'Sheet1';

    if (initialHeaders.length > 0) {
      await sheetsApi.appendRow(
        token,
        created.spreadsheetId,
        firstSheetTitle,
        initialHeaders
      );
    }

    return {
      spreadsheetId: created.spreadsheetId,
      title: created.properties?.title || title,
      firstSheetTitle,
    };
  },

  async appendRow(
    token: string,
    spreadsheetId: string,
    sheetTitle: string,
    rowValues: string[]
  ): Promise<void> {
    const safeRange = `'${sheetTitle.replace(/'/g, "''")}'!A1`;
    await workspaceFetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
        spreadsheetId
      )}/values/${encodeURIComponent(safeRange)}:append?valueInputOption=USER_ENTERED`,
      token,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ values: [rowValues] }),
      }
    );
  },
};

// ---------- Gmail ----------

export interface GmailMessageSummary {
  id: string;
  threadId: string;
  subject: string;
  from: string;
  date: string;
  snippet: string;
}

interface GmailPayloadPart {
  mimeType?: string;
  body?: { data?: string };
  parts?: GmailPayloadPart[];
}

function decodeBase64Url(input: string): string {
  const base64 = input.replace(/-/g, '+').replace(/_/g, '/');
  const pad = base64.length % 4;
  const padded = pad ? base64 + '='.repeat(4 - pad) : base64;
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function encodeBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function extractBodyText(payload?: GmailPayloadPart): string {
  if (!payload) return '';
  if (payload.mimeType === 'text/plain' && payload.body?.data) {
    return decodeBase64Url(payload.body.data);
  }
  if (payload.parts) {
    for (const part of payload.parts) {
      const text = extractBodyText(part);
      if (text) return text;
    }
  }
  if (payload.body?.data) {
    return decodeBase64Url(payload.body.data);
  }
  return '';
}

export const gmailApi = {
  async listMessages(
    token: string,
    query = ''
  ): Promise<GmailMessageSummary[]> {
    const params = new URLSearchParams({ maxResults: '12' });
    if (query.trim()) {
      params.set('q', query.trim());
    }
    const listData = await workspaceFetch<{
      messages?: Array<{ id: string; threadId: string }>;
    }>(
      `https://gmail.googleapis.com/gmail/v1/users/me/messages?${params.toString()}`,
      token
    );

    const refs = listData.messages || [];
    const details = await Promise.all(
      refs.map(async (ref) => {
        const msg = await workspaceFetch<{
          id: string;
          threadId: string;
          snippet?: string;
          payload?: {
            headers?: Array<{ name: string; value: string }>;
          };
        }>(
          `https://gmail.googleapis.com/gmail/v1/users/me/messages/${encodeURIComponent(
            ref.id
          )}?format=metadata&metadataHeaders=Subject&metadataHeaders=From&metadataHeaders=Date`,
          token
        );

        const headers = msg.payload?.headers || [];
        const getHeader = (name: string) =>
          headers.find((h) => h.name.toLowerCase() === name.toLowerCase())
            ?.value || '';

        return {
          id: msg.id,
          threadId: msg.threadId,
          subject: getHeader('Subject') || '(No Subject)',
          from: getHeader('From') || 'Unknown Sender',
          date: getHeader('Date') || '',
          snippet: msg.snippet || '',
        };
      })
    );

    return details;
  },

  async getMessageBody(token: string, messageId: string): Promise<string> {
    const msg = await workspaceFetch<{ payload?: GmailPayloadPart }>(
      `https://gmail.googleapis.com/gmail/v1/users/me/messages/${encodeURIComponent(
        messageId
      )}?format=full`,
      token
    );
    return extractBodyText(msg.payload) || 'No plain text content available.';
  },

  async sendEmail(
    token: string,
    { to, subject, body }: { to: string; subject: string; body: string }
  ): Promise<void> {
    const rawEmail = [
      `To: ${to}`,
      `Subject: ${subject}`,
      'Content-Type: text/plain; charset="UTF-8"',
      'MIME-Version: 1.0',
      '',
      body,
    ].join('\r\n');

    const encoded = encodeBase64Url(rawEmail);
    await workspaceFetch(
      'https://gmail.googleapis.com/gmail/v1/users/me/messages/send',
      token,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ raw: encoded }),
      }
    );
  },
};

// ---------- Google Calendar ----------

export interface CalendarEventItem {
  id: string;
  summary: string;
  description?: string;
  location?: string;
  htmlLink?: string;
  start?: { dateTime?: string; date?: string };
  end?: { dateTime?: string; date?: string };
}

export const calendarApi = {
  async listUpcomingEvents(token: string): Promise<CalendarEventItem[]> {
    const params = new URLSearchParams({
      timeMin: new Date().toISOString(),
      singleEvents: 'true',
      orderBy: 'startTime',
      maxResults: '20',
    });
    const data = await workspaceFetch<{ items?: CalendarEventItem[] }>(
      `https://www.googleapis.com/calendar/v3/calendars/primary/events?${params.toString()}`,
      token
    );
    return data.items || [];
  },

  async createEvent(
    token: string,
    payload: {
      summary: string;
      description?: string;
      location?: string;
      startIso: string;
      endIso: string;
    }
  ): Promise<CalendarEventItem> {
    return workspaceFetch<CalendarEventItem>(
      'https://www.googleapis.com/calendar/v3/calendars/primary/events',
      token,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          summary: payload.summary,
          description: payload.description || undefined,
          location: payload.location || undefined,
          start: { dateTime: payload.startIso },
          end: { dateTime: payload.endIso },
        }),
      }
    );
  },

  async deleteEvent(token: string, eventId: string): Promise<void> {
    await workspaceFetch<void>(
      `https://www.googleapis.com/calendar/v3/calendars/primary/events/${encodeURIComponent(
        eventId
      )}`,
      token,
      { method: 'DELETE' }
    );
  },
};
