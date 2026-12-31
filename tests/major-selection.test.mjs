import {test} from 'node:test';
import assert from 'node:assert/strict';
import {majors,universities} from '../data/catalog.mjs';
import {majorChoiceDiscovery,majorChoiceKey,majorChoices,matchesSelectedMajor,normalizeSelectedMajorKeys,schoolProgramGroups,sortMajorChoices,sortMatchingSchools} from '../shared/domain.mjs';
import {majorIdentity,toggleMajorGroup} from '../shared/major-selection.mjs';
import {majorGuide} from '../shared/major-guides.mjs';
import {groupChoicesByMoetGroup,pickPrimaryMoetCode,resolveMoetGroup} from '../shared/moet-groups.mjs';

test('reviewed delivery variants share a discovery choice while exact programmes and evidence remain distinct',()=>{
  const choices=majorChoices(majors),it=choices.find(c=>c.key==='48|Công nghệ thông tin');
  assert.equal(choices.length,625);
  assert.equal(choices.reduce((sum,c)=>sum+c.programCount,0),3580);
  assert.ok(it.names.includes('Công nghệ thông tin (chất lượng cao)'));
  assert.ok(it.names.includes('Công nghệ thông tin (cơ sở Hậu Giang)'));
  for(const id of ['CTU-7480201','CTU-7480201C','CTU-7480201H']){
    const programme=majors.find(m=>m.id===id);
    assert.equal(majorChoiceKey(programme),it.key);
    assert.equal(matchesSelectedMajor(programme,[it.key]),true);
  }
  const programmes=majorGuide(it,majors,universities).programs;
  assert.equal(programmes.find(p=>p.id==='CTU-7480201C').name,'Công nghệ thông tin (chất lượng cao)');
  assert.equal(programmes.find(p=>p.id==='CTU-7480201C').evidence,null);
  assert.ok(programmes.find(p=>p.id==='CTU-7480201').evidence);
  assert.equal(majorIdentity({field:'22',name:'Ngôn ngữ Hàn',code:'7220210'}).name,'Ngôn ngữ Hàn Quốc');
  assert.equal(majorChoiceKey({field:'54',name:'Đảm bảo chất lượng và An toàn thực phẩm',code:'7540106'}),'54|Đảm bảo chất lượng và an toàn thực phẩm');
  // Same codes are not sufficient: the source catalogue has a code reused by
  // different names, and a specialisation is not just a delivery variant.
  const distinct=['Kỹ thuật dữ liệu','Mạng máy tính và truyền thông dữ liệu','Công nghệ thông tin','Khoa học máy tính','Kỹ thuật máy tính (Thiết kế vi mạch bán dẫn)'];
  assert.equal(new Set(distinct.map(name=>majorChoiceKey({field:'48',name,code:'7480102'}))).size,distinct.length);
  const wrongCode={field:'48',name:'Công nghệ thông tin (chất lượng cao)',code:'7480101C'};
  assert.notEqual(majorChoiceKey(wrongCode),it.key);
  assert.notEqual(majorChoiceKey(majors.find(m=>m.id==='HCMUS-7480201_NN')),it.key);
});

test('legacy selections migrate without duplicates or losing campus-specific programme coverage',()=>{
  const next=normalizeSelectedMajorKeys(['it|Công nghệ thông tin (chất lượng cao)','it|Công nghệ thông tin','it|Công nghệ thông tin (cơ sở Hậu Giang)','social|Công nghệ sinh học'],majors);
  assert.deepEqual(next,['48|Công nghệ thông tin','42|Công nghệ sinh học']);
  assert.equal(matchesSelectedMajor(majors.find(m=>m.id==='CTU-7480201H'),next),true);
  assert.deepEqual(normalizeSelectedMajorKeys(next,majors),next);
});

test('bulk selection covers an entire group, supports partial choices and never clears another group',()=>{
  const choices=majorChoices(majors),business=choices.filter(c=>c.field==='34');
  assert.ok(business.length>36,'exercise choices spanning at least three pages');
  const other='48|Công nghệ thông tin';
  const partial=[other,business[0].key];
  const all=toggleMajorGroup(partial,business);
  assert.equal(all.length,business.length+1);
  assert.ok(business.every(c=>all.includes(c.key)));
  assert.deepEqual(toggleMajorGroup(all,business),[other]);
  const removed=all.filter(key=>key!==business.at(-1).key);
  assert.deepEqual(toggleMajorGroup(removed,business),[...removed,business.at(-1).key]);
  assert.deepEqual(toggleMajorGroup(partial,[]),partial);
});

test('choice ordering prioritises actual specialist-school offerings and identifies group-only admissions',()=>{
  const choices=majorChoiceDiscovery(majors,universities);
  const it=sortMajorChoices(choices.filter(c=>c.field==='48').map(c=>({...c,fit:c.name==='Tin học ứng dụng'?100:10})));
  assert.equal(it[0].name,'An toàn thông tin');
  assert.equal(it[0].schools[0].id,'UIT');
  assert.ok(!it[0].schools.some(u=>u.id==='HCMUS'),'do not invent an HCMUS information-security programme');
  assert.equal(sortMajorChoices(it,'fit')[0].name,'Tin học ứng dụng');
  const software=choices.find(c=>c.name==='Kỹ thuật phần mềm');
  assert.equal(software.schools.find(u=>u.id==='HCMUS').groupOnly,true);
  for(const choice of choices){
    const actual=new Set(majors.filter(m=>matchesSelectedMajor(m,[choice.key])).map(m=>m.universityId));
    assert.deepEqual(new Set(choice.schools.map(u=>u.id)),actual,choice.key);
  }
});

test('highest THPT sorting uses sourced direct /30 cutoffs only and missing values come last',()=>{
  const score=(method,value,more={})=>({method,value,scale:30,year:2026,source:'https://example.edu.vn/admissions',...more});
  const make=(id,name,scores)=>({id,name,field:'it',holland:'IRC',universityId:'UIT',admissionScores:scores});
  const programmes=[
    make('a','Ngành A',[score('composite',100,{scale:100}),score('thpt-equivalent',30),score('thpt',30,{scoreType:'floor'}),score('thpt',29,{year:2025})]),
    make('b','Ngành B',[score('thpt',24)]),
    make('c','Ngành C',[score('thpt',27),score('thpt',29,{source:''}),score('thpt-weighted',30)]),
    make('d','Ngành D',[score('thpt',28,{scale:40}),score('dgnl',1200,{scale:1200})]),
  ];
  const choices=majorChoiceDiscovery(programmes,[{id:'UIT',name:'UIT'}]);
  const ordered=sortMajorChoices(choices,'thpt');
  assert.deepEqual(ordered.map(c=>c.name),['Ngành C','Ngành B','Ngành A','Ngành D']);
  assert.equal(ordered[0].highestThpt.value,27);
  assert.equal(ordered[0].highestThpt.programId,'c');
  assert.equal(ordered[2].highestThpt,null);
});

test('multiple fields alternate specialist schools without duplicates or losing filtered programmes',()=>{
  const it={field:'it',name:'Công nghệ thông tin'},business={field:'business',name:'Quản trị kinh doanh'};
  const school=(id,programs)=>({id,name:id,programs});
  const schools=[school('UEL',[business]),school('HCMUS',[it]),school('HCMUT',[it,business]),school('UEH',[it,business]),school('UIT',[it])];
  const keys=['it|Công nghệ thông tin','business|Quản trị kinh doanh'];
  const sorted=sortMatchingSchools(schools,keys);
  assert.deepEqual(sorted.map(u=>u.id),['UIT','UEH','HCMUT','UEL','HCMUS']);
  assert.deepEqual(sortMatchingSchools([...schools].reverse(),keys),sorted);
  assert.deepEqual(sortMatchingSchools(schools.filter(u=>u.id!=='UEH'),keys).map(u=>u.id),['UIT','UEL','HCMUT','HCMUS']);
  assert.deepEqual(sorted.flatMap(u=>u.programs.map(m=>`${u.id}|${m.field}|${m.name}`)).sort(),schools.flatMap(u=>u.programs.map(m=>`${u.id}|${m.field}|${m.name}`)).sort());
  assert.deepEqual(sortMatchingSchools(schools.filter(u=>u.programs.includes(it)),[keys[0]]).map(u=>u.id),['UIT','HCMUT','HCMUS','UEH']);
  assert.deepEqual(sortMatchingSchools([],keys),[]);
});

test('school programme groups use canonical selections and reviewed admission groups exactly once',()=>{
  const programmes=[
    majors.find(m=>m.id==='HCMUS-7460108_NN'),
    {id:'legacy-bio',field:'31',name:'Công nghệ sinh học'},
    {id:'business',field:'34',name:'Quản trị kinh doanh'},
  ];
  assert.ok(programmes[0]);
  const keys=['46|Khoa học dữ liệu','42|Công nghệ sinh học','34|Quản trị kinh doanh'];
  const grouped=schoolProgramGroups(programmes,keys);
  assert.deepEqual(grouped.map(g=>g.field),['46','42','34']);
  assert.deepEqual(grouped.flatMap(g=>g.programs),programmes);
  const overlapping=schoolProgramGroups([programmes[0]],[...keys,majorChoiceKey(programmes[0])]);
  assert.equal(overlapping.flatMap(g=>g.programs).length,1);
  assert.deepEqual(schoolProgramGroups([],keys),[]);
});

test('MOET 3-level hierarchy groups all 625 choices into 4-digit Nhóm ngành with 7-digit codes intact',()=>{
  const byKey=new Map();
  for(const m of majors){
    const k=majorChoiceKey(m);
    if(!byKey.has(k))byKey.set(k,[]);
    byKey.get(k).push(m);
  }
  const enriched=majorChoices(majors).map(c=>{
    const primaryCode=pickPrimaryMoetCode(byKey.get(c.key),c.field);
    const moetGroup=resolveMoetGroup(c,primaryCode);
    return {...c,primaryCode,moetGroup};
  });
  const itGroups=groupChoicesByMoetGroup(enriched.filter(c=>c.field==='48'));
  assert.deepEqual(itGroups.map(g=>g.code),['4801','4802']);
  const cs=itGroups[0].choices.find(c=>c.name==='Khoa học máy tính');
  const it=itGroups[1].choices.find(c=>c.name==='Công nghệ thông tin');
  assert.equal(cs?.primaryCode,'7480101');
  assert.equal(it?.primaryCode,'7480201');
  const allGrouped=groupChoicesByMoetGroup(enriched);
  assert.equal(allGrouped.reduce((s,g)=>s+g.choices.length,0),enriched.length);
  assert.ok(allGrouped.every(g=>/^\d{4}$/.test(g.code)&&g.name.length>0));
});
