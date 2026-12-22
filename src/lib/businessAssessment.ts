export const BUSINESS_ASSESSMENT_SERVICE = 'Industrial Business Assessment';
export const SECTORS = ['Manufacturing & machinery', 'Industrial suppliers & distributors', 'Engineering & technical services', 'Education & training', 'Other B2B business'] as const;
export const GOALS = ['Generate qualified leads', 'Improve technical product marketing', 'Improve brand credibility', 'Automate repetitive work', 'Expand into new markets'] as const;

export const QUESTIONS = [
  { id: 'positioning', title: 'Brand positioning', question: 'How clearly does your company explain its value to industrial buyers?', action: 'Clarify product positioning, buyer segments and website messaging.', service: 'Brand positioning and marketing strategy' },
  { id: 'collateral', title: 'Technical content', question: 'How organized are your product specifications, catalogues and sales materials?', action: 'Build a consistent technical content and catalogue system.', service: 'Technical catalogues and sales content' },
  { id: 'leadgen', title: 'Lead generation', question: 'How consistently do digital channels generate qualified business enquiries?', action: 'Plan focused campaigns for your ideal industrial buyers.', service: 'B2B lead generation campaigns' },
  { id: 'followup', title: 'Sales follow-up', question: 'How consistently are enquiries tracked and followed up?', action: 'Map a simple lead pipeline and follow-up process.', service: 'Sales process and CRM workflow' },
  { id: 'automation', title: 'Digital automation', question: 'How much of your repetitive marketing and reporting work is automated?', action: 'Identify repetitive tasks and introduce measured automation.', service: 'AI-assisted marketing operations' },
] as const;
export type QuestionId = typeof QUESTIONS[number]['id'];
export const OPTIONS = [
  { value: 0, label: 'Not in place' },
  { value: 1, label: 'Ad hoc / inconsistent' },
  { value: 2, label: 'Partly established' },
  { value: 3, label: 'Consistent and reviewed' },
] as const;
export type Answers = Partial<Record<QuestionId, number>>;

export function assessBusiness(answers: Answers) {
  if (!QUESTIONS.every(q => typeof answers[q.id] === 'number' && OPTIONS.some(o => o.value === answers[q.id]))) return null;
  const areas = QUESTIONS.map(q => ({ ...q, value: answers[q.id]!, percent: Math.round(answers[q.id]! / 3 * 100) }));
  const score = Math.round(areas.reduce((sum, area) => sum + area.value, 0) / (areas.length * 3) * 100);
  const priorities = areas.filter(a => a.value < 3).sort((a,b) => a.value-b.value).slice(0,3);
  return { score, areas, priorities, level: score < 40 ? 'Building foundations' : score < 75 ? 'Ready to improve' : 'Established, ready to optimize' };
}
export function formatAssessmentBrief(sector: string, goal: string, assessment: NonNullable<ReturnType<typeof assessBusiness>>) {
  return [
    'I would like a proposal based on my industrial business self-assessment.',
    'Sector: ' + sector,
    'Primary goal: ' + goal,
    'Self-assessment readiness: ' + assessment.score + '/100 (' + assessment.level + ')',
    '',
    'Reported readiness by area:',
    ...assessment.areas.map(a => '- ' + a.title + ': ' + OPTIONS.find(o => o.value === a.value)?.label),
    '',
    'Suggested scope (for discussion):',
    ...(assessment.priorities.length ? assessment.priorities.map(a => '- ' + a.service + ': ' + a.action) : ['- Review current processes and identify opportunities for measured improvement.']),
    '',
    'Additional details: ',
  ].join('\n');
}
