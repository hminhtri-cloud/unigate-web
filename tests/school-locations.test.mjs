import test from 'node:test';
import assert from 'node:assert/strict';
import {universities} from '../data/catalog.mjs';
import {getSchoolCampuses,getSchoolLocation,googleMapsUrl} from '../shared/school-locations.mjs';

test('every university in the catalog resolves to valid nationwide Vietnam coordinates and Maps URL',()=>{
  assert.ok(universities.length>=180);
  for(const uni of universities){
    const campuses=getSchoolCampuses(uni);
    assert.ok(campuses.length>=1,`missing campuses for ${uni.id}`);
    const loc=getSchoolLocation(uni);
    assert.ok(loc,`missing location for ${uni.id}`);
    for(const c of campuses){
      assert.ok(c.lat>=8.5&&c.lat<=23.5,`lat out of Vietnam bounds for ${uni.id}: ${c.lat}`);
      assert.ok(c.lng>=102.0&&c.lng<=110.0,`lng out of Vietnam bounds for ${uni.id}: ${c.lng}`);
      assert.ok(c.area&&c.area.length>1,`missing area for ${uni.id}`);
    }
    assert.match(googleMapsUrl(uni),/^https:\/\/www\.google\.com\/maps\/search\/\?api=1&query=/);
  }
  const hcmut=universities.find(u=>u.id==='HCMUT');
  const hcmutCampuses=getSchoolCampuses(hcmut);
  assert.equal(hcmutCampuses.length,2);
  assert.ok(hcmutCampuses.some(c=>c.cluster==='thuduc-vnu'));
  assert.ok(getSchoolLocation(universities.find(u=>u.id==='HUST')).lat>20.5);
  assert.ok(getSchoolLocation(universities.find(u=>u.id==='DUT')).lat>15.5);
});
