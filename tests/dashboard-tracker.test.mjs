import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_MILESTONES,
  STUDY_TIPS,
  formatDateVi,
  getCountdownParts,
  getDailyTipIndex,
  isValidIsoDate,
  normalizeMilestones,
  pickActiveMilestoneId,
} from '../shared/dashboard-tracker.mjs';

test('validates and formats ISO dates in Vietnamese format',()=>{
  assert.equal(isValidIsoDate('2027-06-11'),true);
  assert.equal(isValidIsoDate('2027-02-29'),false);
  assert.equal(isValidIsoDate('not-a-date'),false);
  assert.equal(formatDateVi('2027-06-11'),'11/06/2027');
});

test('computes upcoming, today, and passed countdown states accurately',()=>{
  const upcoming=getCountdownParts('2027-06-11','07:30',new Date(2027,5,9,6,0,0));
  assert.equal(upcoming.status,'upcoming');
  assert.equal(upcoming.days,2);
  assert.equal(upcoming.hours,1);
  assert.equal(upcoming.minutes,30);
  assert.equal(upcoming.daysCalendar,2);

  const today=getCountdownParts('2027-06-11','07:30',new Date(2027,5,11,6,15,0));
  assert.equal(today.status,'today');
  assert.equal(today.hours,1);
  assert.equal(today.minutes,15);

  const passed=getCountdownParts('2027-06-11','07:30',new Date(2027,5,14,10,0,0));
  assert.equal(passed.status,'passed');
  assert.equal(passed.days,3);
});

test('normalizes customized milestone dates and personal milestones sorted chronologically',()=>{
  const normalized=normalizeMilestones([
    {id:'thpt-exam',date:'2027-06-15'},
    {id:'bad-override',date:'2027-13-45'},
    {id:'custom-ielts',title:'Thi IELTS Academic',date:'2027-02-20',category:'exam',custom:true,note:'Mục tiêu 7.0'},
    {id:'custom-invalid',title:'Bỏ qua',date:'invalid',custom:true},
  ]);

  assert.equal(normalized.length,DEFAULT_MILESTONES.length+1);
  assert.equal(normalized[0].id,'custom-ielts');
  assert.equal(normalized[0].custom,true);
  const thpt=normalized.find(item=>item.id==='thpt-exam');
  assert.equal(thpt.date,'2027-06-15');
  assert.equal(thpt.edited,true);
  const vact1=normalized.find(item=>item.id==='vact-1');
  assert.equal(vact1.edited,false);
});

test('picks preferred or featured upcoming milestone by default',()=>{
  const milestones=normalizeMilestones(DEFAULT_MILESTONES);
  assert.equal(pickActiveMilestoneId(milestones,'',new Date(2026,11,18,9,0,0)),'thpt-exam');
  assert.equal(pickActiveMilestoneId(milestones,'wish-register',new Date(2026,11,18,9,0,0)),'wish-register');
  assert.equal(pickActiveMilestoneId(milestones,'',new Date(2027,6,1,9,0,0)),'wish-register');
  assert.equal(pickActiveMilestoneId(milestones,'',new Date(2027,11,1,9,0,0)),'admission-result');
});

test('returns a valid daily study tip index',()=>{
  const idx=getDailyTipIndex(new Date(2026,11,18));
  assert.ok(idx>=0&&idx<STUDY_TIPS.length);
});
