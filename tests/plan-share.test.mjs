import test from 'node:test';
import assert from 'node:assert/strict';
import {
  decodeSharedCompare,
  decodeSharedPlan,
  encodeSharedCompare,
  encodeSharedPlan,
} from '../shared/plan-share.mjs';

test('encodes and decodes Vietnamese wishlist share tokens cleanly',()=>{
  const token=encodeSharedPlan({
    ownerName:'Nguyễn Minh Khôi',
    wishes:[
      {majorId:'uit-cntt',note:'Ngành yêu thích nhất · mục tiêu NV1'},
      {majorId:'hcmus-khmt',note:'Phương án cân bằng'},
    ],
  });
  assert.ok(token.length>10);
  const decoded=decodeSharedPlan(token);
  assert.equal(decoded.ownerName,'Nguyễn Minh Khôi');
  assert.equal(decoded.wishes.length,2);
  assert.equal(decoded.wishes[0].majorId,'uit-cntt');
  assert.equal(decoded.wishes[0].note,'Ngành yêu thích nhất · mục tiêu NV1');
});

test('rejects invalid share tokens safely',()=>{
  assert.equal(decodeSharedPlan(''),null);
  assert.equal(decodeSharedPlan('not-valid-base64!!!'),null);
});

test('encodes and decodes compare IDs capped at 3 unique items',()=>{
  const encoded=encodeSharedCompare(['m1','m2','m3','m4']);
  assert.equal(encoded,'m1,m2,m3');
  assert.deepEqual(decodeSharedCompare('m1, m2, m1, m3, m4'),['m1','m2','m3']);
  assert.deepEqual(decodeSharedCompare(''),[]);
});
