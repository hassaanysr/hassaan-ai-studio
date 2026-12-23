import defaultPartners from '../data/partners.json';
import type { VisionaryMindItem } from '../types/content';
const defaults: VisionaryMindItem[]=defaultPartners.qsMinds.visionaryMinds;
const normalize=(value:string)=>value.toLowerCase().replace(/[^a-z0-9]/g,'');
const placeholders=new Set(['Co-Strategist · Industrial & Commercial','Principal Lead · IT & Networking','Lead Specialist · HSE & Training']);
/** Cached older site data may contain the original placeholder roster.
 * Preserve configured real profiles and all identified portraits. Restore names
 * only for empty placeholder records, never assign an unidentified photo.
 */
export function restoreTeamProfiles(current: VisionaryMindItem[]|undefined): VisionaryMindItem[] {
  if (!current?.length) return defaults;
  const known=new Map(defaults.map(entry=>[normalize(entry.name),entry]));
  const result=current.flatMap(member=>{
    const baseline=known.get(normalize(member.name));
    if(baseline) return [{...baseline,...member,portraitImage:member.portraitImage||baseline.portraitImage,linkedinUrl:member.linkedinUrl&&!member.linkedinUrl.includes('placeholder')?member.linkedinUrl:baseline.linkedinUrl}];
    if(placeholders.has(member.name)&&!member.portraitImage) return [];
    return [member];
  });
  const names=new Set(result.map(member=>normalize(member.name)));
  const usedIds=new Set(result.map(member=>member.id));
  return [...result,...defaults.filter(member=>!names.has(normalize(member.name))).map(member=>{let id=member.id;while(usedIds.has(id)) id+='-restored';usedIds.add(id);return {...member,id};})];
}
