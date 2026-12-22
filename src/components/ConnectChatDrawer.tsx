import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Mail,
  MessageSquare,
  Send,
  User,
  X,
} from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { sanitizeSafeUrl } from '../lib/mediaUtils';

interface ConnectChatDrawerProps {
  open: boolean;
  onClose: () => void;
}

const QUICK_TOPICS = [
  'Industrial Product Catalogue',
  'Machinery B2B Marketing',
  'Trade Exhibition Campaign',
  'Freelance Industrial Retainer',
];

export function ConnectChatDrawer({ open, onClose }: ConnectChatDrawerProps) {
  const {
    content: { profile, siteConfig, partners },
  } = useSiteContent();
  const [selectedTopic, setSelectedTopic] = useState(QUICK_TOPICS[0]);
  const [message, setMessage] = useState(
    'Hi Hassaan, I would like to discuss a freelance industrial marketing project.'
  );
  const [avatarFailed, setAvatarFailed] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const founderMind = partners.qsMinds.visionaryMinds?.find(
    (m) => m.id === 'mind-hassaan'
  );
  const resolvedAvatar =
    profile.portraitImage?.trim() ||
    partners.qsMinds.founderImage?.trim() ||
    founderMind?.portraitImage?.trim() ||
    '';
  const hasAvatar = Boolean(resolvedAvatar) && !avatarFailed;

  const whatsappDigits = siteConfig.contact.whatsappNumber.replace(/[^0-9]/g, '');
  const composedText = `[${selectedTopic}] ${message.trim()}`;
  const whatsappHref = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    composedText
  )}`;
  const emailHref = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
    `Freelance Inquiry: ${selectedTopic}`
  )}&body=${encodeURIComponent(composedText)}`;
  const linkedinHref = sanitizeSafeUrl(siteConfig.contact.linkedinUrl) || '#';

  const handleSelectTopic = (topic: string) => {
    setSelectedTopic(topic);
    setMessage(
      `Hi Hassaan, I would like to connect regarding ${topic.toLowerCase()} for our industrial business.`
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-end bg-[#0B1930]/45 p-4 backdrop-blur-[1px] sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="hassaan-chat-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="industrial-frame-3d w-full max-w-md border border-slate-300 bg-white text-[#334155]">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 bg-[#0B1930] px-5 py-4 text-white">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#38BDF8] bg-[#071122]">
              {hasAvatar ? (
                <img
                  src={resolvedAvatar}
                  alt={profile.name}
                  onError={() => setAvatarFailed(true)}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <User className="h-5 w-5 text-[#60A5FA]" strokeWidth={1.6} />
              )}
            </div>
            <div className="min-w-0">
              <h2
                id="hassaan-chat-title"
                className="truncate font-display text-base font-bold text-white"
              >
                Chat with {profile.name}
              </h2>
              <p className="truncate text-xs text-slate-300">
                Available for Freelance Industrial Projects
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close chat panel"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-slate-700 text-slate-300 transition-colors hover:border-white hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-4 p-5">
          <div>
            <p className="text-xs font-semibold text-[#0B1930]">
              Select Discussion Topic
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {QUICK_TOPICS.map((topic) => {
                const active = selectedTopic === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => handleSelectTopic(topic)}
                    className={`min-h-[44px] sm:min-h-[38px] rounded-sm border px-3 py-2 text-left text-xs sm:text-[11px] font-semibold transition-colors ${
                      active
                        ? 'border-[#2563EB] bg-[#2563EB] text-white'
                        : 'border-slate-200 bg-[#F1F5F9] text-[#334155] hover:border-[#0B1930] hover:text-[#0B1930]'
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="hassaan-chat-message"
              className="block text-xs font-semibold text-[#0B1930]"
            >
              Message to Discuss
            </label>
            <textarea
              id="hassaan-chat-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share your machinery line, marketing goal, or timeline..."
              className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white p-3 text-sm text-[#0B1930] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {whatsappDigits && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="industrial-btn-3d inline-flex min-h-[48px] sm:min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#2563EB] px-4 py-3 sm:py-2 text-sm sm:text-xs font-semibold text-white whitespace-nowrap hover:bg-[#1D4ED8]"
              >
                <MessageSquare className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
                <span>Chat on WhatsApp</span>
              </a>
            )}
            <a
              href={emailHref}
              className="industrial-btn-navy-3d inline-flex min-h-[48px] sm:min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#0B1930] px-4 py-3 sm:py-2 text-sm sm:text-xs font-semibold text-white whitespace-nowrap hover:bg-slate-800"
            >
              <Mail className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
              <span>Email Hassaan</span>
            </a>
          </div>

          <div className="flex items-center justify-between border-t border-slate-200 pt-3.5 text-xs">
            <a
              href={linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#0B1930] hover:text-[#2563EB]"
            >
              <span>Connect on LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <Link
              to={`/contact?service=${encodeURIComponent(selectedTopic)}`}
              onClick={onClose}
              className="inline-flex items-center gap-1.5 font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Full Project Brief</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
