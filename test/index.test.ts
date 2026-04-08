import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  StatusCodes,
  ReasonPhrases,
  getReasonPhrase,
  getStatusCode,
  getStatusText,
  HUMAN_REQUIRED,
  OK,
  NOT_FOUND,
} from '../src/index.ts';

// 427 additions
test('StatusCodes.HUMAN_REQUIRED === 427', () => {
  assert.equal(StatusCodes.HUMAN_REQUIRED, 427);
});

test('ReasonPhrases.HUMAN_REQUIRED === "Human Required"', () => {
  assert.equal(ReasonPhrases.HUMAN_REQUIRED, 'Human Required');
});

test('getReasonPhrase(427) returns "Human Required"', () => {
  assert.equal(getReasonPhrase(427), 'Human Required');
});

test('getReasonPhrase("427") returns "Human Required"', () => {
  assert.equal(getReasonPhrase('427'), 'Human Required');
});

test('getStatusCode("Human Required") returns 427', () => {
  assert.equal(getStatusCode('Human Required'), 427);
});

test('getStatusText(427) returns "Human Required" (deprecated alias)', () => {
  assert.equal(getStatusText(427), 'Human Required');
});

test('legacy HUMAN_REQUIRED === 427', () => {
  assert.equal(HUMAN_REQUIRED, 427);
});

// Passthrough of upstream codes
test('StatusCodes.OK === 200', () => {
  assert.equal(StatusCodes.OK, 200);
});

test('ReasonPhrases.OK === "OK"', () => {
  assert.equal(ReasonPhrases.OK, 'OK');
});

test('getReasonPhrase(200) returns "OK"', () => {
  assert.equal(getReasonPhrase(200), 'OK');
});

test('getStatusCode("Not Found") returns 404', () => {
  assert.equal(getStatusCode('Not Found'), 404);
});

test('legacy OK === 200', () => {
  assert.equal(OK, 200);
});

test('legacy NOT_FOUND === 404', () => {
  assert.equal(NOT_FOUND, 404);
});

// Error cases delegate to upstream
test('getReasonPhrase(999) throws', () => {
  assert.throws(() => getReasonPhrase(999));
});

test('getStatusCode("Nonexistent") throws', () => {
  assert.throws(() => getStatusCode('Nonexistent'));
});
