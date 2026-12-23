import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useSearchParams, useLocation } from 'react-router-dom';
import {
  ArrowUpRight,
  Calendar,
  Check,
  Copy,
  Mail,
  MessageSquare,
  Send,
} from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { useWorkspaceAuth } from '../context/WorkspaceAuthContext';
import { gmailApi, WorkspaceAuthError } from '../lib/workspaceApi';
import { sanitizeSafeUrl } from '../lib/mediaUtils';
import { GoogleSignInButton } from '../components/GoogleSignInButton';
import { ConfirmActionModal } from '../components/ConfirmActionModal';
import { BUSINESS_ASSESSMENT_SERVICE } from '../lib/businessAssessment';
import { STUDIO_COLLABORATION_SERVICE } from '../lib/studioCollaboration';
import { RevealOnScroll } from '../components/RevealOnScroll';

export function ContactPage() {
  const {
    content: { services, siteConfig },
  } = useSiteContent();
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const assessmentBrief = typeof location.state?.assessmentBrief === 'string' ? location.state.assessmentBrief.slice(0, 10000) : '';
  const requestedService = searchParams.get('service');
  const isStudioInquiry = searchParams.get('from') === 'studio' || requestedService === BUSINESS_ASSESSMENT_SERVICE || requestedService?.startsWith('AI Studio — ');
  const visibleServices = isStudioInquiry ? services.filter(service => !['business-consulting', 'education-recruitment-marketing'].includes(service.id)) : services;
  const initialService = requestedService || visibleServices[0]?.title || '';
  const { isOwner, needsAuth, token, signIn, isSigningIn, invalidateToken } =
    useWorkspaceAuth();

  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [requiredService, setRequiredService] = useState(initialService);
  const isCollaboration = requiredService === STUDIO_COLLABORATION_SERVICE;
  const [budget, setBudget] = useState('');
  const [description, setDescription] = useState(assessmentBrief);
  const [validationError, setValidationError] = useState('');
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [pendingGmailSend, setPendingGmailSend] = useState(false);
  const [sendingGmail, setSendingGmail] = useState(false);
  const [gmailSentNotice, setGmailSentNotice] = useState<string | null>(null);

  const sections = siteConfig.sections!;
  const contactCopy = sections.contactPage;
  const seo = sections.seo;

  usePageMeta({
    title: isStudioInquiry ? 'Contact Industrial AI Studio' : seo.contactTitle,
    description: seo.contactDescription,
    keywords: 'Hire Industrial Marketing Consultant, Project Brief, B2B Marketing Contact, Hassaan Yasir',
  });

  const formattedMessage = useMemo(() => {
    return [
      `Project Inquiry — ${requiredService || 'General Consultation'}`,
      ``,
      `Full Name: ${fullName || '[Not provided]'}`,
      `Company Name: ${companyName || '[Not provided]'}`,
      `Email Address: ${email || '[Not provided]'}`,
      `Required Service: ${requiredService || '[Not selected]'}`,
      `Estimated Project Budget: ${budget || 'Not specified'}`,
      ``,
      `Project Description:`,
      `${description || '[No description entered yet]'}`,
    ].join('\n');
  }, [fullName, companyName, email, requiredService, budget, description]);

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(
      `Project Inquiry: ${requiredService || 'Consulting'} — ${companyName || fullName || 'New Inquiry'}`
    );
    const body = encodeURIComponent(formattedMessage);
    return `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
  }, [companyName, formattedMessage, fullName, requiredService, siteConfig.contact.email]);

  const validateForm = () => {
    setValidationError('');
    if (!fullName.trim() || (!isCollaboration && !companyName.trim()) || !email.trim() || !description.trim()) {
      setValidationError(
        isCollaboration ? 'Please enter your name, email and a short introduction.' : 'Please complete your full name, company name, email address, and project description.'
      );
      return false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setValidationError('Please enter a valid email address.');
      return false;
    }
    return true;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validateForm()) return;
    window.location.href = mailtoHref;
  };

  const handleRequestGmailSend = () => {
    setGmailSentNotice(null);
    if (!validateForm()) return;
    setPendingGmailSend(true);
  };

  const confirmGmailSend = async () => {
    if (!token) return;
    setSendingGmail(true);
    setValidationError('');
    try {
      await gmailApi.sendEmail(token, {
        to: siteConfig.contact.email,
        subject: `Project Inquiry: ${requiredService || 'Consulting'} — ${companyName || fullName}`,
        body: formattedMessage,
      });
      setPendingGmailSend(false);
      setGmailSentNotice(
        `Sent project inquiry via Gmail to ${siteConfig.contact.email}.`
      );
    } catch (err) {
      setPendingGmailSend(false);
      if (err instanceof WorkspaceAuthError) {
        invalidateToken(err.message);
        return;
      }
      setValidationError(
        err instanceof Error
          ? err.message
          : 'Unable to send inquiry through Gmail.'
      );
    } finally {
      setSendingGmail(false);
    }
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      setValidationError(
        'Unable to copy automatically. Please use the Open Email Application button below.'
      );
    }
  };

  const whatsappDigits = siteConfig.contact.whatsappNumber.replace(/[^0-9]/g, '');

  return (
    <div>
      {/* Header */}
      <section className="studio-cad-surface border-b border-slate-200 bg-[#F1F5F9] py-7 sm:py-10">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#2563EB]">
            {isStudioInquiry ? 'Industrial AI Studio' : 'Hassaan Yasir'}
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-[#0B1930] [text-wrap:balance] sm:text-4xl lg:text-5xl">
            {isCollaboration ? 'Join the Industrial AI Studio mission.' : isStudioInquiry ? 'Let’s discuss your business project.' : contactCopy.headline}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#334155]">
            {isCollaboration ? 'Introduce yourself and tell us how you would like to contribute to industrial marketing and AI-powered content.' : isStudioInquiry ? 'Tell us what you need. We’ll use your brief to discuss the right solution.' : siteConfig.availabilityNotice}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-white py-7 sm:py-10">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Inquiry Form Builder */}
            <div className="lg:col-span-7">
              <div className="border border-slate-200 bg-white p-4 sm:p-6">
                <h2 className="font-display text-xl font-bold text-[#0B1930]">
                  {isCollaboration ? 'Register your interest' : contactCopy.formHeading}
                </h2>
                <p className="mt-2 text-sm text-[#334155]">
                  {isCollaboration ? 'Share your experience, interests or ideas. This is an invitation to explore collaboration, not a job offer.' : contactCopy.formDescription}
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="full-name"
                        className="block text-xs font-semibold text-[#0B1930]"
                      >
                        Full Name <span className="text-[#2563EB]">*</span>
                      </label>
                      <input
                        id="full-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className="mt-1.5 h-11 w-full rounded-sm border border-slate-300 px-3.5 text-base sm:text-sm text-[#0B1930] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="company-name"
                        className="block text-xs font-semibold text-[#0B1930]"
                      >
                        Company Name {isCollaboration ? "(Optional)" : <span className="text-[#2563EB]">*</span>}
                      </label>
                      <input
                        id="company-name"
                        type="text"
                        required={!isCollaboration}
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Organisation or company"
                        className="mt-1.5 h-11 w-full rounded-sm border border-slate-300 px-3.5 text-base sm:text-sm text-[#0B1930] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="email-address"
                        className="block text-xs font-semibold text-[#0B1930]"
                      >
                        Email Address <span className="text-[#2563EB]">*</span>
                      </label>
                      <input
                        id="email-address"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="mt-1.5 h-11 w-full rounded-sm border border-slate-300 px-3.5 text-base sm:text-sm text-[#0B1930] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="required-service"
                        className="block text-xs font-semibold text-[#0B1930]"
                      >
                        Required Service
                      </label>
                      <select
                        id="required-service"
                        value={requiredService}
                        onChange={(e) => setRequiredService(e.target.value)}
                        className="mt-1.5 h-11 w-full rounded-sm border border-slate-300 bg-white px-3.5 text-base sm:text-sm text-[#0B1930] focus:border-[#2563EB] focus:outline-none"
                      >
                        {visibleServices.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                        {isStudioInquiry && <><option value={STUDIO_COLLABORATION_SERVICE}>{STUDIO_COLLABORATION_SERVICE}</option><option value={BUSINESS_ASSESSMENT_SERVICE}>{BUSINESS_ASSESSMENT_SERVICE}</option>
                        {siteConfig.sections!.aiStudio.tools.map(tool => <option key={tool.id} value={'AI Studio — ' + tool.title}>{'AI Studio — ' + tool.title}</option>)}</>}
                        <option value="General Executive Consultation">
                          General Executive Consultation
                        </option>
                      </select>
                    </div>
                  </div>

                  {!isCollaboration && <div>
                    <label
                      htmlFor="project-budget"
                      className="block text-xs font-semibold text-[#0B1930]"
                    >
                      Estimated Project Budget (Optional)
                    </label>
                    <input
                      id="project-budget"
                      type="text"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      placeholder="e.g., Scope-based / Retainer / International Project"
                      className="mt-1.5 h-11 w-full rounded-sm border border-slate-300 px-3.5 text-base sm:text-sm text-[#0B1930] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
                    />
                  </div>}

                  <div>
                    <label
                      htmlFor="project-description"
                      className="block text-xs font-semibold text-[#0B1930]"
                    >
                      {isCollaboration ? "Your introduction and interests" : "Project Description"} <span className="text-[#2563EB]">*</span>
                    </label>
                    <textarea
                      id="project-description"
                      required
                      rows={5}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder={isCollaboration ? "Tell us about your experience, ideas and areas of interest..." : "Outline your product lines, exhibition dates, target market, or consulting objectives..."}
                      className="mt-1.5 w-full rounded-sm border border-slate-300 p-3.5 text-base sm:text-sm text-[#0B1930] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
                    />
                  </div>

                  {validationError && (
                    <div
                      role="alert"
                      className="border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
                    >
                      {validationError}
                    </div>
                  )}

                  {gmailSentNotice && (
                    <div className="border border-slate-200 bg-[#F1F5F9] px-4 py-3 text-xs font-medium text-[#0B1930]">
                      {gmailSentNotice}
                    </div>
                  )}

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
                    <button
                      type="submit"
                      className="industrial-btn-3d inline-flex min-h-[50px] sm:min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-sm bg-[#2563EB] px-6 py-3 sm:py-2.5 text-[15px] sm:text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1930]"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Open Inquiry in Email App</span>
                    </button>

                    {!needsAuth && token && (
                      <button
                        type="button"
                        onClick={handleRequestGmailSend}
                        className="industrial-btn-navy-3d inline-flex min-h-[50px] sm:min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-sm bg-[#0B1930] px-5 py-3 sm:py-2.5 text-[15px] sm:text-sm font-semibold text-white transition-colors hover:bg-slate-800"
                      >
                        <Send className="h-4 w-4" />
                        <span>Send via Gmail</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex min-h-[48px] sm:min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-sm border border-slate-300 bg-white px-5 py-3 sm:py-2.5 text-sm font-semibold text-[#0B1930] transition-colors hover:bg-[#F1F5F9]"
                    >
                      {copiedSummary ? (
                        <>
                          <Check className="h-4 w-4 text-[#2563EB]" />
                          <span>Brief Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          <span>Copy Brief Text</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Direct Contact Channels & Workspace Access */}
            <aside className="space-y-6 lg:col-span-5">
              <div className="border border-slate-200 bg-[#F1F5F9] p-4 sm:p-6">
                <h2 className="font-display text-lg font-bold text-[#0B1930]">
                  {contactCopy.channelsHeading}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-500">
                  {contactCopy.channelsDescription}
                </p>

                <div className="mt-6 space-y-4">
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="flex items-start gap-3.5 border border-slate-200 bg-white p-4 transition-colors hover:border-[#2563EB]"
                  >
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-500">
                        Corporate Email
                      </p>
                      <p className="mt-0.5 truncate text-sm font-semibold text-[#0B1930]">
                        {siteConfig.contact.email}
                      </p>
                    </div>
                  </a>

                  {!isStudioInquiry && <a
                    href={sanitizeSafeUrl(siteConfig.contact.linkedinUrl) || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3.5 border border-slate-200 bg-white p-4 transition-colors hover:border-[#2563EB]"
                  >
                    <ArrowUpRight className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-500">
                        LinkedIn
                      </p>
                      <p className="mt-0.5 truncate text-sm font-semibold text-[#0B1930]">
                        {siteConfig.contact.linkedinLabel}
                      </p>
                    </div>
                  </a>}

                  <a
                    href={`https://wa.me/${whatsappDigits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3.5 border border-slate-200 bg-white p-4 transition-colors hover:border-[#2563EB]"
                  >
                    <MessageSquare className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-500">
                        WhatsApp
                      </p>
                      <p className="mt-0.5 truncate text-sm font-semibold text-[#0B1930]">
                        {siteConfig.contact.whatsappDisplay}
                      </p>
                    </div>
                  </a>
                </div>
              </div>

              {isOwner && (
                <div className="border border-slate-200 bg-white p-4 sm:p-6">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-[#2563EB]" />
                    <h3 className="font-display text-base font-bold text-[#0B1930]">
                      Owner Workspace Access
                    </h3>
                  </div>
                  {needsAuth ? (
                    <div className="mt-3 space-y-4">
                      <p className="text-xs leading-relaxed text-[#334155]">
                        Connect your Google session to send inquiries via Gmail or access Drive, Sheets, and Calendar.
                      </p>
                      <GoogleSignInButton onClick={signIn} disabled={isSigningIn} />
                    </div>
                  ) : (
                    <div className="mt-3 space-y-3">
                      <p className="text-xs leading-relaxed text-[#334155]">
                        Your owner Google session is active.
                      </p>
                      <Link
                        to="/workspace"
                        className="inline-flex min-h-[40px] items-center justify-center rounded-sm bg-[#0B1930] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
                      >
                        Open Executive Workspace
                      </Link>
                    </div>
                  )}
                </div>
              )}

              {!isStudioInquiry && <div className="border border-slate-200 bg-[#0B1930] p-6 text-white sm:p-8">
                <h3 className="font-display text-base font-bold text-white">
                  {contactCopy.engagementHeading}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                  {contactCopy.engagementItems.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 bg-[#2563EB]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>}
            </aside>
          </RevealOnScroll>
        </div>
      </section>

      <ConfirmActionModal
        open={pendingGmailSend}
        title="Send Project Inquiry via Gmail?"
        description="Confirm sending this project brief from your connected Gmail account."
        details={[
          `To: ${siteConfig.contact.email}`,
          `Subject: Project Inquiry: ${requiredService || 'Consulting'} — ${companyName || fullName}`,
        ]}
        confirmLabel="Send Email"
        isBusy={sendingGmail}
        onConfirm={confirmGmailSend}
        onCancel={() => setPendingGmailSend(false)}
      />
    </div>
  );
}

