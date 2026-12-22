import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, CheckCircle2, ClipboardCheck, Copy, RefreshCw } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useSiteContent } from '../context/SiteContentContext';
import { assessBusiness, formatAssessmentBrief, QUESTIONS, OPTIONS, SECTORS, GOALS, BUSINESS_ASSESSMENT_SERVICE } from '../lib/businessAssessment';
import type { Answers } from '../lib/businessAssessment';

export function BusinessAssessmentPage() {
  const { content: { siteConfig } } = useSiteContent();
  const studio = siteConfig.sections!.aiStudio;
  const [sector, setSector] = useState<string>(SECTORS[0]);
  const [goal, setGoal] = useState<string>(GOALS[0]);
  const [answers, setAnswers] = useState<Answers>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const resultRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLHeadingElement>(null);
  const completed = QUESTIONS.filter(q => answers[q.id] !== undefined).length;
  const result = assessBusiness(answers);
  const brief = result ? formatAssessmentBrief(sector, goal, result) : '';
  usePageMeta({title: studio.assessmentHeading + ' | ' + studio.productName, description: studio.assessmentDescription});

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!result) return;
    setSubmitted(true);
    requestAnimationFrame(() => resultRef.current?.focus());
  }
  function reset() {
    setSubmitted(false);
    setAnswers({});
    setSector(SECTORS[0]);
    setGoal(GOALS[0]);
    setCopied(false);
    setCopyError(false);
    requestAnimationFrame(() => formRef.current?.focus());
  }
  async function copyBrief() {
    try { await navigator.clipboard.writeText(brief); setCopied(true); setCopyError(false); }
    catch { setCopyError(true); setCopied(false); }
  }
  return (
    <div className="bg-[#F1F5F9]">
      <section className="studio-premium-surface border-b border-[#203655] text-white">
        <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <Link to="/ai-studio" className="inline-flex items-center gap-2 text-sm font-semibold text-[#93C5FD] hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden="true" />{studio.productName}</Link>
          <h1 className="mt-4 max-w-3xl font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">{studio.assessmentHeading}</h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">{studio.assessmentDescription}</p>
          <p className="mt-4 text-xs text-[#93C5FD]">Free self-assessment · No sign-in · No data submitted automatically</p>
        </div>
      </section>
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {!submitted || !result ? (
          <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
            <form onSubmit={onSubmit} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
              <h2 tabIndex={-1} ref={formRef} className="font-display text-2xl font-bold text-[#081629]">Tell us about your business</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-semibold text-[#081629]">Business sector
                  <select value={sector} onChange={e=>setSector(e.target.value)} className="mt-2 block min-h-12 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium">{SECTORS.map(s=><option key={s}>{s}</option>)}</select>
                </label>
                <label className="text-sm font-semibold text-[#081629]">Primary goal
                  <select value={goal} onChange={e=>setGoal(e.target.value)} className="mt-2 block min-h-12 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium">{GOALS.map(g=><option key={g}>{g}</option>)}</select>
                </label>
              </div>
              {QUESTIONS.map((q,index)=><fieldset key={q.id} className="mt-6 border-t border-slate-200 pt-5">
                <legend className="px-1 text-xs font-bold text-[#2563EB]">{index+1}. {q.title}</legend>
                <p className="mb-3 text-sm font-semibold text-[#081629]">{q.question}</p>
                <div className="grid gap-2 sm:grid-cols-2">{OPTIONS.map(option=><label key={option.value} className={'flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border px-3 py-2.5 text-sm '+(answers[q.id]===option.value?'border-[#2563EB] bg-blue-50 font-semibold text-[#1D4ED8]':'border-slate-200 text-slate-700 hover:border-slate-400')}>
                  <input type="radio" name={q.id} value={option.value} checked={answers[q.id]===option.value} required onChange={()=>setAnswers(prev=>({...prev,[q.id]:option.value}))} className="h-4 w-4 shrink-0 accent-[#2563EB]" />{option.label}
                </label>)}</div>
              </fieldset>)}
              <button type="submit" disabled={completed!==QUESTIONS.length} className="mt-8 flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 font-semibold text-white hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:bg-slate-400">View my assessment <ArrowRight className="h-4 w-4" aria-hidden="true" /></button>
            </form>
            <aside className="self-start rounded-2xl border border-[#253B59] bg-[#081629] p-6 text-white lg:sticky lg:top-24">
              <ClipboardCheck className="h-7 w-7 text-[#38BDF8]" aria-hidden="true" />
              <h2 className="mt-4 text-lg font-bold text-white">Your progress</h2>
              <p aria-live="polite" className="mt-2 text-sm text-slate-300">{completed} of {QUESTIONS.length} questions answered</p>
              <progress max={QUESTIONS.length} value={completed} className="mt-3 block h-2 w-full overflow-hidden rounded-full accent-[#38BDF8]" aria-label="Assessment progress" />
              <ul className="mt-6 space-y-3">{QUESTIONS.map(q=><li key={q.id} className="flex items-center gap-2 text-sm text-slate-200"><CheckCircle2 className={'h-4 w-4 shrink-0 '+(answers[q.id]!==undefined?'text-[#38BDF8]':'text-slate-500')} aria-hidden="true" />{q.title}</li>)}</ul>
              <p className="mt-6 border-t border-slate-700 pt-4 text-xs leading-relaxed text-slate-300">This is a starting point based on your answers, not an independent audit or an AI-generated forecast.</p>
            </aside>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr]">
            <section className="rounded-2xl border border-[#253B59] bg-[#081629] p-6 text-white sm:p-8">
              <h2 ref={resultRef} tabIndex={-1} className="font-display text-xl font-bold text-white">Your business readiness</h2>
              <p className="mt-4 text-6xl font-bold tabular-nums tracking-tight text-[#38BDF8]">{result.score}<span className="text-2xl text-slate-400"> / 100</span></p>
              <p className="mt-2 font-semibold text-white">{result.level}</p>
              <p className="mt-2 text-sm text-slate-300">{sector} · {goal}</p>
              <div className="mt-6 space-y-4">{result.areas.map(a=><div key={a.id}><div className="flex justify-between gap-2 text-sm"><span>{a.title}</span><span className="tabular-nums">{a.percent}%</span></div><div className="mt-1.5 h-2 rounded-full bg-slate-700" role="progressbar" aria-label={a.title} aria-valuenow={a.percent} aria-valuemin={0} aria-valuemax={100}><div className="h-2 rounded-full bg-[#38BDF8]" style={{width:a.percent+'%'}} /></div></div>)}</div>
              <p className="mt-6 text-xs leading-relaxed text-slate-400">Equal-weight scoring: five answers, each from 0 to 3. The result is self-reported, not a validated performance score.</p>
              <button type="button" onClick={reset} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#93C5FD] hover:underline"><RefreshCw className="h-4 w-4" aria-hidden="true" />Retake assessment</button>
            </section>
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="font-display text-2xl font-bold text-[#081629]">Your recommended next steps</h2>
              {result.priorities.length ? <ol className="mt-5 space-y-3">{result.priorities.map(a=><li key={a.id} className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"><h3 className="font-bold text-[#081629]">{a.service}</h3><p className="mt-1 text-sm leading-relaxed text-slate-600">{a.action}</p></li>)}</ol> : <p className="mt-4 text-sm leading-relaxed text-slate-600">Your reported processes are established. A focused review can help identify the next measurable improvements.</p>}
              <div className="mt-6 border-t border-slate-200 pt-5">
                <h3 className="font-bold text-[#081629]">Turn this into a project brief</h3>
                <p className="mt-2 text-sm text-slate-600">Review the suggested scope and request a tailored proposal. No payment or commitment is required.</p>
                <Link to={'/contact?from=studio&service='+encodeURIComponent(BUSINESS_ASSESSMENT_SERVICE)} state={{assessmentBrief:brief}} className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 font-semibold text-white hover:bg-[#1D4ED8]">{studio.proposalLabel}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                <button type="button" onClick={copyBrief} className="mt-2 flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 text-sm font-semibold hover:border-[#2563EB]"><Copy className="h-4 w-4" aria-hidden="true" />{copied?'Brief copied':'Copy project brief'}</button>
                {copyError && <p role="status" className="mt-2 text-xs text-slate-600">Clipboard unavailable. Use Request a Proposal to review and copy your brief.</p>}
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
