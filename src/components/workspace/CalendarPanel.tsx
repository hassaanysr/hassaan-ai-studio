import { useCallback, useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Calendar, MapPin, Plus, RefreshCw, Trash2 } from 'lucide-react';
import {
  calendarApi,
  WorkspaceAuthError,
  type CalendarEventItem,
} from '../../lib/workspaceApi';
import { useWorkspaceAuth } from '../../context/WorkspaceAuthContext';
import { ConfirmActionModal } from '../ConfirmActionModal';

export function CalendarPanel() {
  const { token, invalidateToken } = useWorkspaceAuth();
  const [events, setEvents] = useState<CalendarEventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const [summary, setSummary] = useState('');
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('10:00');
  const [endTime, setEndTime] = useState('11:00');
  const [description, setDescription] = useState('');

  const [pendingCreate, setPendingCreate] = useState<{
    summary: string;
    location?: string;
    description?: string;
    startIso: string;
    endIso: string;
  } | null>(null);
  const [pendingDelete, setPendingDelete] = useState<CalendarEventItem | null>(
    null
  );
  const [isMutating, setIsMutating] = useState(false);

  const loadEvents = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError(null);
    try {
      const items = await calendarApi.listUpcomingEvents(token);
      setEvents(items);
    } catch (err) {
      if (err instanceof WorkspaceAuthError) {
        invalidateToken(err.message);
        return;
      }
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to load Google Calendar events.'
      );
    } finally {
      setLoading(false);
    }
  }, [token, invalidateToken]);

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  const handleRequestCreate = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!summary.trim() || !date) {
      setError('Please provide an event title and date.');
      return;
    }

    const startDateObj = new Date(`${date}T${startTime}:00`);
    const endDateObj = new Date(`${date}T${endTime}:00`);
    if (
      Number.isNaN(startDateObj.getTime()) ||
      Number.isNaN(endDateObj.getTime()) ||
      endDateObj <= startDateObj
    ) {
      setError('End time must be after start time.');
      return;
    }

    setPendingCreate({
      summary: summary.trim(),
      location: location.trim() || undefined,
      description: description.trim() || undefined,
      startIso: startDateObj.toISOString(),
      endIso: endDateObj.toISOString(),
    });
  };

  const confirmCreateEvent = async () => {
    if (!token || !pendingCreate) return;
    setIsMutating(true);
    setError(null);
    setStatusMessage(null);
    try {
      const created = await calendarApi.createEvent(token, pendingCreate);
      setStatusMessage(`Scheduled "${created.summary}" on Google Calendar.`);
      setPendingCreate(null);
      setSummary('');
      setLocation('');
      setDescription('');
      await loadEvents();
    } catch (err) {
      if (err instanceof WorkspaceAuthError) {
        invalidateToken(err.message);
        return;
      }
      setError(
        err instanceof Error ? err.message : 'Failed to create calendar event.'
      );
      setPendingCreate(null);
    } finally {
      setIsMutating(false);
    }
  };

  const confirmDeleteEvent = async () => {
    if (!token || !pendingDelete) return;
    setIsMutating(true);
    setError(null);
    setStatusMessage(null);
    try {
      await calendarApi.deleteEvent(token, pendingDelete.id);
      setStatusMessage(`Removed "${pendingDelete.summary}" from Google Calendar.`);
      setPendingDelete(null);
      await loadEvents();
    } catch (err) {
      if (err instanceof WorkspaceAuthError) {
        invalidateToken(err.message);
        return;
      }
      setError(
        err instanceof Error ? err.message : 'Failed to delete calendar event.'
      );
      setPendingDelete(null);
    } finally {
      setIsMutating(false);
    }
  };

  const formatEventDate = (ev: CalendarEventItem) => {
    const raw = ev.start?.dateTime || ev.start?.date;
    if (!raw) return 'Date unavailable';
    const d = new Date(raw);
    return ev.start?.dateTime
      ? d.toLocaleString(undefined, {
          dateStyle: 'medium',
          timeStyle: 'short',
        })
      : d.toLocaleDateString(undefined, { dateStyle: 'medium' });
  };

  return (
    <div className="space-y-6">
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
        {/* Upcoming Events */}
        <div className="border border-slate-200 bg-white lg:col-span-7">
          <div className="flex items-center justify-between border-b border-slate-200 bg-[#F1F5F9] px-5 py-3.5">
            <h3 className="font-display text-sm font-bold text-[#0B1930]">
              Upcoming Calendar Events
            </h3>
            <button
              type="button"
              onClick={loadEvents}
              disabled={loading}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1930] hover:text-[#2563EB]"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`}
              />
              <span>Refresh</span>
            </button>
          </div>

          {loading ? (
            <div className="space-y-2 p-5">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-14 animate-pulse bg-[#F1F5F9]" />
              ))}
            </div>
          ) : events.length === 0 ? (
            <div className="p-10 text-center text-xs text-slate-500">
              No upcoming events found on your primary Google Calendar.
            </div>
          ) : (
            <ul className="divide-y divide-slate-200">
              {events.map((ev) => (
                <li
                  key={ev.id}
                  className="flex items-start justify-between gap-4 p-5 hover:bg-[#F8FAFC]"
                >
                  <div className="min-w-0">
                    <p className="font-display text-xs font-semibold tabular-nums text-[#2563EB]">
                      {formatEventDate(ev)}
                    </p>
                    <h4 className="mt-1 font-display text-sm font-bold text-[#0B1930]">
                      {ev.summary || '(Untitled Event)'}
                    </h4>
                    {ev.location && (
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                        <MapPin className="h-3.5 w-3.5 shrink-0" />
                        <span>{ev.location}</span>
                      </p>
                    )}
                    {ev.description && (
                      <p className="mt-1.5 line-clamp-2 text-xs text-[#334155]">
                        {ev.description}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setPendingDelete(ev)}
                    aria-label={`Delete event ${ev.summary}`}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-slate-200 text-slate-500 transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Schedule New Event */}
        <form
          onSubmit={handleRequestCreate}
          className="border border-slate-200 bg-[#F1F5F9] p-6 lg:col-span-5"
        >
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-[#2563EB]" />
            <h3 className="font-display text-base font-bold text-[#0B1930]">
              Schedule Consultation or Milestone
            </h3>
          </div>

          <div className="mt-4 space-y-3">
            <input
              type="text"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Meeting or Exhibition Title"
              aria-label="Event title"
              className="h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-sm text-[#0B1930] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
            />
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              aria-label="Event date"
              className="h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-sm tabular-nums text-[#0B1930] focus:border-[#2563EB] focus:outline-none"
            />
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600">
                  Start Time
                </label>
                <input
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="mt-1 h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-sm tabular-nums text-[#0B1930] focus:border-[#2563EB] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600">
                  End Time
                </label>
                <input
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="mt-1 h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-sm tabular-nums text-[#0B1930] focus:border-[#2563EB] focus:outline-none"
                />
              </div>
            </div>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Location or video call link (optional)"
              aria-label="Event location"
              className="h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-sm text-[#0B1930] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
            />
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Agenda or notes (optional)"
              aria-label="Event description"
              className="w-full rounded-sm border border-slate-300 bg-white p-3 text-sm text-[#0B1930] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-sm bg-[#2563EB] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
            >
              <Plus className="h-4 w-4" />
              <span>Create Calendar Event</span>
            </button>
          </div>
        </form>
      </div>

      <ConfirmActionModal
        open={Boolean(pendingCreate)}
        title="Schedule Google Calendar Event?"
        description="Confirm adding this event to your primary Google Calendar."
        details={
          pendingCreate
            ? [
                `Title: ${pendingCreate.summary}`,
                `Start: ${new Date(pendingCreate.startIso).toLocaleString()}`,
              ]
            : []
        }
        confirmLabel="Create Event"
        isBusy={isMutating}
        onConfirm={confirmCreateEvent}
        onCancel={() => setPendingCreate(null)}
      />

      <ConfirmActionModal
        open={Boolean(pendingDelete)}
        title="Delete Calendar Event?"
        description="Confirm removing this event from your Google Calendar. This action cannot be undone."
        details={
          pendingDelete
            ? [`Event: ${pendingDelete.summary || '(Untitled Event)'}`]
            : []
        }
        confirmLabel="Delete Event"
        destructive
        isBusy={isMutating}
        onConfirm={confirmDeleteEvent}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}
