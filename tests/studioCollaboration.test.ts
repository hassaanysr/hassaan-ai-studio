import { test } from 'node:test';
import assert from 'node:assert/strict';
import { STUDIO_COLLABORATION_SERVICE, studioCollaborationHref } from '../src/lib/studioCollaboration';
import siteConfig from '../src/data/siteConfig.json';
import seo from '../src/data/seoPages.json';
test('mission invitation selects the studio collaboration enquiry',()=>{
  const url=new URL(studioCollaborationHref,'https://hassaanyasir.ai.studio');
  assert.equal(url.pathname,'/contact');
  assert.equal(url.searchParams.get('from'),'studio');
  assert.equal(url.searchParams.get('service'),STUDIO_COLLABORATION_SERVICE);
  assert.equal(seo['/'].sections[0].links?.[0].href,studioCollaborationHref);
});
test('world-first positioning is aspirational and invitation is present',()=>{
  assert.match(siteConfig.sections.aiStudio.missionIntro,/mission is to build a world-first/i);
  assert.match(siteConfig.sections.aiStudio.collaborationIntro,/like-minded industrial marketers/i);
});
