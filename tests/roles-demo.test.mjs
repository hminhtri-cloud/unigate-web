import test from 'node:test';
import assert from 'node:assert/strict';
import { majors } from '../data/catalog.mjs';
import {
  applyCutoffPatchToMajor,
  BATCH_CUTOFF_SAMPLE_CSV,
  buildDemoCohort,
  buildInitialDemoClassrooms,
  buildInitialDemoNotes,
  exportCohortToCsv,
  generateJoinCode,
  parseBatchCutoffInput,
} from '../shared/roles-demo.mjs';

test('parseBatchCutoffInput parses valid CSV with combinations and catches bad rows', () => {
  const { validRows, errors } = parseBatchCutoffInput(BATCH_CUTOFF_SAMPLE_CSV, majors);
  assert.equal(errors.length, 0);
  assert.equal(validRows.length, 3);
  assert.equal(validRows[0].year, 2027);
  assert.equal(validRows[0].value, 27.5);
  assert.deepEqual(validRows[0].combinations, ['A00', 'A01', 'D01']);

  const badCsv = `majorId,year,method,value,scale,source
UNKNOWN-999,2027,thpt,25,30,https://example.com
UIT-001,2027,thpt,35,30,https://tuyensinh.uit.edu.vn/`;
  const bad = parseBatchCutoffInput(badCsv, majors);
  assert.equal(bad.validRows.length, 0);
  assert.equal(bad.errors.length, 2);
});

test('applyCutoffPatchToMajor preserves previous years while adding new year', () => {
  const sample = majors.find((m) => m.id === 'UIT-001') || majors[0];
  const prevLen = (sample.admissionScores || []).length;
  const patched = applyCutoffPatchToMajor(sample, {
    year: 2027,
    method: 'thpt',
    value: 27.4,
    scale: 30,
    combinations: ['A00', 'A01'],
    source: 'https://tuyensinh.uit.edu.vn/',
  });
  assert.equal(patched.admissionScores.length, prevLen + 1);
  assert.equal(patched.admissionScores[0].year, 2027);
  assert.equal(patched.admissionScores[0].value, 27.4);

  const patchedAgain = applyCutoffPatchToMajor(patched, {
    year: 2027,
    method: 'thpt',
    value: 27.8,
    scale: 30,
    source: 'https://tuyensinh.uit.edu.vn/',
  });
  assert.equal(patchedAgain.admissionScores.length, prevLen + 1);
  assert.equal(patchedAgain.admissionScores[0].value, 27.8);
});

test('buildDemoCohort maps students to classrooms and exports valid CSV', () => {
  const notes = buildInitialDemoNotes();
  const classrooms = buildInitialDemoClassrooms();
  const cohort = buildDemoCohort({ majors }, null, notes, classrooms);
  assert.equal(cohort.length, 6);
  const khoi = cohort.find((s) => s.id === 'demo');
  assert.ok(khoi);
  assert.equal(khoi.classroomId, 'cls-12a1');
  assert.equal(khoi.reviewStatus, 'reviewed');
  const csv = exportCohortToCsv(cohort);
  assert.ok(csv.includes('Nguyễn Minh Khôi'));
  assert.match(generateJoinCode('UG'), /^UG-[A-Z2-9]{4}$/);
});
