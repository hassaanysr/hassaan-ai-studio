import { test } from 'node:test';
import assert from 'node:assert/strict';
import { proofLogos, brandWebsite, brandAnchor, brandIntro } from '../src/lib/brandProof';
import partners from '../src/data/partners.json';
import type { PartnersData } from '../src/types/content';

test('logo categories remain independent', () => {
  const data = partners as PartnersData;
  const industrial = proofLogos(data, 'industrial');
  assert.ok(industrial.some(item => item.name.includes('SOUND')));
  assert.ok(!industrial.some(item => /QS Minds|Campus|IICC|Zylo/i.test(item.name)));
  assert.deepEqual(proofLogos(data, 'partners').map(item=>item.name), data.businessPartnerNetwork.map(item=>item.name));
});
test('configured URL takes priority; known sites work; unsafe and unknown links have no external destination', () => {
  const item = {id:'sound',name:'SOUND Machinery',logo:''};
  assert.equal(brandWebsite(item),'https://www.soundimm.com/');
  assert.equal(brandWebsite({...item,website:'https://example.com/brand'}),'https://example.com/brand');
  assert.equal(brandWebsite({id:'unknown',name:'Unknown Co',logo:'',website:'javascript:alert(1)'}),'');
  assert.equal(brandAnchor(item),'brand-soundmachinery-sound');
  assert.ok(brandIntro(item));
});
