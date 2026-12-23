import { test } from 'node:test';
import assert from 'node:assert/strict';
import { restoreTeamProfiles } from '../src/lib/teamProfiles';
test('restore five named QS Minds profiles when no data is configured',()=>{
  assert.deepEqual(restoreTeamProfiles(undefined).map(m=>m.name),['Hassaan Yasir','Yasir Aziz Qureshi','Ammad Ahmed','Nasir Aziz Qureshi','Affan Yasir']);
});
test('keep configured portrait and remove empty legacy placeholder',()=>{
 const list=restoreTeamProfiles([{id:'mind-2',name:'Co-Strategist · Industrial & Commercial',role:'Placeholder',domain:'',introduction:'',portraitImage:'',linkedinUrl:''},{id:'x',name:'Ammad Ahmed',role:'HSE Consultant',domain:'HSE',introduction:'Existing bio',portraitImage:'/assets/uploads/actual.jpg',linkedinUrl:''}]);
 assert.equal(list.length,5);
 assert.equal(list.find(m=>m.name==='Ammad Ahmed')?.portraitImage,'/assets/uploads/actual.jpg');
 assert.equal(list.find(m=>m.name==='Ammad Ahmed')?.introduction,'Existing bio');
});
test('never relabel a legacy photo as a different person',()=>{
 const list=restoreTeamProfiles([{id:'mind-2',name:'Co-Strategist · Industrial & Commercial',role:'Legacy',domain:'',introduction:'',portraitImage:'/assets/uploads/legacy.jpg',linkedinUrl:''}]);
 assert.equal(list.find(m=>m.role==='Legacy')?.portraitImage,'/assets/uploads/legacy.jpg');
 assert.equal(list.find(m=>m.name==='Yasir Aziz Qureshi')?.portraitImage,'/assets/images/team/yasir-aziz-qureshi.webp');
});
